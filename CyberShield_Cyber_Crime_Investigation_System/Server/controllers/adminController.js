const pool=require("../config/db");
const bcrypt=require("bcryptjs");

exports.stats=async(req,res)=>{
 try{
  const [[users]]=await pool.query("SELECT COUNT(*) total_users FROM users");
  const [[cases]]=await pool.query("SELECT COUNT(*) total_cases FROM cases");
  const [[open]]=await pool.query("SELECT COUNT(*) open_cases FROM cases WHERE status NOT IN ('Closed','Rejected')");
  const [[evidence]]=await pool.query("SELECT COUNT(*) total_evidence FROM evidence");
  const [byStatus]=await pool.query("SELECT status,COUNT(*) count FROM cases GROUP BY status ORDER BY count DESC");
  res.json({success:true,stats:{...users,...cases,...open,...evidence},byStatus});
 }catch(e){console.error(e);res.status(500).json({success:false,message:"Analytics unavailable"});}
};

exports.users=async(req,res)=>{
 const [rows]=await pool.query("SELECT id,name,email,phone,role,badge_no,department,created_at FROM users ORDER BY created_at DESC");
 res.json({success:true,users:rows});
};

exports.createStaff=async(req,res)=>{
 try{
  const {name,email,password,phone,role,badge_no,department}=req.body;
  if(!["officer","forensic"].includes(role)) return res.status(400).json({success:false,message:"Staff role must be officer or forensic"});
  const hash=await bcrypt.hash(password||"ChangeMe@123",12);
  const [r]=await pool.query("INSERT INTO users(name,email,password,phone,role,badge_no,department) VALUES(?,?,?,?,?,?,?)",
   [name,email,hash,phone||null,role,badge_no||null,department||null]);
  res.status(201).json({success:true,message:"Staff account created",id:r.insertId});
 }catch(e){console.error(e);res.status(500).json({success:false,message:e.code==="ER_DUP_ENTRY"?"Email already exists":"Could not create staff"});}
};


exports.auditLogs=async(req,res)=>{
 try{
  const [rows]=await pool.query(`SELECT a.id,a.action,a.entity_type,a.entity_id,a.details,a.created_at,u.name user_name,u.role FROM audit_logs a LEFT JOIN users u ON u.id=a.user_id ORDER BY a.created_at DESC LIMIT 200`);
  res.json({success:true,logs:rows});
 }catch(e){console.error(e);res.status(500).json({success:false,message:"Audit log unavailable"});}
};

exports.updateUser=async(req,res)=>{
 try{
  const id=Number(req.params.id); const {name,email,phone,role,badge_no,department,password}=req.body;
  if(!id) return res.status(400).json({success:false,message:"Invalid user"});
  if(!["admin","officer","forensic","victim"].includes(role)) return res.status(400).json({success:false,message:"Invalid role"});
  if(id===req.user.id && role!=="admin") return res.status(400).json({success:false,message:"You cannot remove your own admin access"});
  if(password && password.trim()){ const hash=await bcrypt.hash(password.trim(),12); await pool.query("UPDATE users SET name=?,email=?,phone=?,role=?,badge_no=?,department=?,password=? WHERE id=?",[name,email,phone||null,role,badge_no||null,department||null,hash,id]); } else { await pool.query("UPDATE users SET name=?,email=?,phone=?,role=?,badge_no=?,department=? WHERE id=?",[name,email,phone||null,role,badge_no||null,department||null,id]); }
  await pool.query("INSERT INTO audit_logs(user_id,action,entity_type,entity_id,details) VALUES(?,?,?,?,?)",[req.user.id,"Admin updated user","user",id,`role=${role}; department=${department||""}`]);
  res.json({success:true,message:"User updated"});
 }catch(e){console.error(e);res.status(500).json({success:false,message:e.code==="ER_DUP_ENTRY"?"Email already exists":"Could not update user"});}
};

exports.deleteUser=async(req,res)=>{
 try{
  const id=Number(req.params.id); if(id===req.user.id) return res.status(400).json({success:false,message:"You cannot delete your own account"});
  const [[u]]=await pool.query("SELECT role FROM users WHERE id=?",[id]);
  if(!u) return res.status(404).json({success:false,message:"User not found"});
  if(u.role==="admin") return res.status(400).json({success:false,message:"Admin accounts cannot be deleted from this panel"});
  await pool.query("DELETE FROM users WHERE id=?",[id]);
  await pool.query("INSERT INTO audit_logs(user_id,action,entity_type,entity_id,details) VALUES(?,?,?,?,?)",[req.user.id,"Admin deleted user","user",id,"User removed by administrator"]);
  res.json({success:true,message:"User deleted"});
 }catch(e){console.error(e);res.status(500).json({success:false,message:"Could not delete user"});}
};
