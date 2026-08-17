const pool=require("../config/db");
const caseNo=()=>`CS-${new Date().getFullYear()}-${Date.now().toString().slice(-7)}`;

exports.create=async(req,res)=>{
 try{
  const {title,crime_type,description,incident_date,location,priority}=req.body;
  if(!title||!crime_type||!description) return res.status(400).json({success:false,message:"Title, crime type and description are required"});
  if(!req.file) return res.status(400).json({success:false,message:"Evidence file is required"});

  const conn=await pool.getConnection();
  try{
   await conn.beginTransaction();
   const [r]=await conn.query("INSERT INTO cases(case_no,victim_id,title,crime_type,description,incident_date,location,priority) VALUES(?,?,?,?,?,?,?,?)",
    [caseNo(),req.user.id,title,crime_type,description,incident_date||null,location||null,priority||"Medium"]);
   const crypto=require("crypto"),fs=require("fs");
   const hash=crypto.createHash("sha256").update(fs.readFileSync(req.file.path)).digest("hex");
   const metadata={originalName:req.file.originalname,mimeType:req.file.mimetype,size:req.file.size,sha256:hash};
   await conn.query(`INSERT INTO evidence(case_id,uploaded_by,original_name,stored_name,mime_type,file_size,sha256,metadata_json) VALUES(?,?,?,?,?,?,?,?)`,
    [r.insertId,req.user.id,req.file.originalname,req.file.filename,req.file.mimetype,req.file.size,hash,JSON.stringify(metadata)]);
   await conn.query("INSERT INTO audit_logs(user_id,action,entity_type,entity_id,details) VALUES(?,?,?,?,?)",[req.user.id,"Case submitted","case",r.insertId,title]);
   await conn.commit();
   conn.release();
   res.status(201).json({success:true,message:"Cyber crime report and evidence submitted",id:r.insertId,evidence_uploaded:true,sha256:hash});
  }catch(dbErr){
   await conn.rollback(); conn.release();
   console.error(dbErr);
   if(req.file?.path) { try{ require("fs").unlinkSync(req.file.path); }catch(_){} }
   throw dbErr;
  }
 }catch(e){console.error("CASE SUBMISSION ERROR:",e);res.status(500).json({success:false,message:e.message||"Could not create case"});}
};

exports.list=async(req,res)=>{
 try{
  let sql=`SELECT c.*, v.name victim_name, o.name officer_name, f.name forensic_name
           FROM cases c JOIN users v ON v.id=c.victim_id
           LEFT JOIN users o ON o.id=c.assigned_officer_id LEFT JOIN users f ON f.id=c.assigned_forensic_id`;
  const params=[];
  if(req.user.role==="victim"){sql+=" WHERE c.victim_id=?";params.push(req.user.id);}
  if(req.user.role==="officer"){sql+=" WHERE c.assigned_officer_id=? OR c.assigned_officer_id IS NULL";params.push(req.user.id);}
  if(req.user.role==="forensic"){sql+=" WHERE c.assigned_forensic_id=? OR c.assigned_forensic_id IS NULL";params.push(req.user.id);}
  sql+=" ORDER BY c.created_at DESC";
  const [rows]=await pool.query(sql,params);res.json({success:true,cases:rows});
 }catch(e){console.error(e);res.status(500).json({success:false,message:"Could not load cases"});}
};

exports.detail=async(req,res)=>{
 try{
  const [[c]]=await pool.query(`SELECT c.*,v.name victim_name,v.email victim_email,o.name officer_name,f.name forensic_name
    FROM cases c JOIN users v ON v.id=c.victim_id LEFT JOIN users o ON o.id=c.assigned_officer_id LEFT JOIN users f ON f.id=c.assigned_forensic_id WHERE c.id=?`,[req.params.id]);
  if(!c) return res.status(404).json({success:false,message:"Case not found"});
  const [e]=await pool.query("SELECT e.*,u.name uploader_name FROM evidence e JOIN users u ON u.id=e.uploaded_by WHERE e.case_id=? ORDER BY e.uploaded_at DESC",[req.params.id]);
  const [s]=await pool.query("SELECT s.*,u.name creator_name FROM suspects s JOIN users u ON u.id=s.created_by WHERE s.case_id=? ORDER BY s.created_at DESC",[req.params.id]);
  const [updates]=await pool.query("SELECT i.*,u.name officer_name FROM investigation_updates i JOIN users u ON u.id=i.officer_id WHERE i.case_id=? ORDER BY i.created_at DESC",[req.params.id]);
  res.json({success:true,case:c,evidence:e,suspects:s,updates});
 }catch(e){console.error(e);res.status(500).json({success:false,message:"Could not load case"});}
};

exports.updateStatus=async(req,res)=>{
 try{
  const {status}=req.body;
  const allowed=["Submitted","Under Review","Investigation","Forensic Analysis","Suspect Identified","Closed","Rejected"];
  if(!allowed.includes(status)) return res.status(400).json({success:false,message:"Invalid case status"});
  await pool.query("UPDATE cases SET status=? WHERE id=?",[status,req.params.id]);
  await pool.query("INSERT INTO audit_logs(user_id,action,entity_type,entity_id,details) VALUES(?,?,?,?,?)",[req.user.id,"Case status changed","case",req.params.id,status]);
  res.json({success:true,message:"Case status updated"});
 }catch(e){console.error(e);res.status(500).json({success:false,message:"Status update failed"});}
};

exports.assign=async(req,res)=>{
 try{
  const {officer_id,forensic_id}=req.body;
  await pool.query("UPDATE cases SET assigned_officer_id=?,assigned_forensic_id=?,status=IF(status='Submitted','Under Review',status) WHERE id=?",[officer_id||null,forensic_id||null,req.params.id]);
  res.json({success:true,message:"Case assignment saved"});
 }catch(e){console.error(e);res.status(500).json({success:false,message:"Assignment failed"});}
};

exports.addSuspect=async(req,res)=>{
 try{
  const {full_name,alias_name,email,phone,social_handle,risk_level,profile_notes}=req.body;
  await pool.query("INSERT INTO suspects(case_id,full_name,alias_name,email,phone,social_handle,risk_level,profile_notes,created_by) VALUES(?,?,?,?,?,?,?,?,?)",
  [req.params.id,full_name||null,alias_name||null,email||null,phone||null,social_handle||null,risk_level||"Medium",profile_notes||null,req.user.id]);
  await pool.query("UPDATE cases SET status=IF(status='Investigation','Suspect Identified',status) WHERE id=?",[req.params.id]);
  res.status(201).json({success:true,message:"Suspect profile created"});
 }catch(e){console.error(e);res.status(500).json({success:false,message:"Could not create suspect"});}
};

exports.addUpdate=async(req,res)=>{
 try{
  const {update_title,update_text,status}=req.body;
  await pool.query("INSERT INTO investigation_updates(case_id,officer_id,update_title,update_text,status) VALUES(?,?,?,?,?)",
  [req.params.id,req.user.id,update_title,update_text,status||null]);
  if(status) await pool.query("UPDATE cases SET status=? WHERE id=?",[status,req.params.id]);
  res.status(201).json({success:true,message:"Investigation update added"});
 }catch(e){console.error(e);res.status(500).json({success:false,message:"Could not add investigation update"});}
};
