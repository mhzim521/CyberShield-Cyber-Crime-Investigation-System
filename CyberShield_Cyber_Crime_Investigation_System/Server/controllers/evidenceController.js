const pool=require("../config/db");
const crypto=require("crypto");
const fs=require("fs");

exports.upload=async(req,res)=>{
 try{
  if(!req.file) return res.status(400).json({success:false,message:"Evidence file is required"});
  if(!req.body.case_id) return res.status(400).json({success:false,message:"Case ID is required"});
  const hash=crypto.createHash("sha256").update(fs.readFileSync(req.file.path)).digest("hex");
  const metadata={originalName:req.file.originalname,mimeType:req.file.mimetype,size:req.file.size,sha256:hash};
  const [r]=await pool.query(`INSERT INTO evidence(case_id,uploaded_by,original_name,stored_name,mime_type,file_size,sha256,metadata_json)
    VALUES(?,?,?,?,?,?,?,?)`,[req.body.case_id,req.user.id,req.file.originalname,req.file.filename,req.file.mimetype,req.file.size,hash,JSON.stringify(metadata)]);
  await pool.query("UPDATE cases SET status=IF(status='Submitted','Forensic Analysis',status) WHERE id=?",[req.body.case_id]);
  res.status(201).json({success:true,message:"Evidence uploaded and SHA-256 calculated",evidence_id:r.insertId,sha256:hash});
 }catch(e){console.error(e);res.status(500).json({success:false,message:"Evidence upload failed"});}
};

exports.verify=async(req,res)=>{
 try{
  const {verification_status,analysis_notes}=req.body;
  await pool.query("UPDATE evidence SET verification_status=?,analysis_notes=? WHERE id=?",[verification_status,analysis_notes||null,req.params.id]);
  res.json({success:true,message:"Evidence verification updated"});
 }catch(e){console.error(e);res.status(500).json({success:false,message:"Verification update failed"});}
};
