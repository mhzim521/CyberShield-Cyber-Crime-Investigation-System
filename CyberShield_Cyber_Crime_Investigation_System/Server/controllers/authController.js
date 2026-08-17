const pool=require("../config/db");
const bcrypt=require("bcryptjs");
const jwt=require("jsonwebtoken");

function token(user){return jwt.sign({id:user.id,name:user.name,email:user.email,role:user.role},process.env.JWT_SECRET||"dev_secret",{expiresIn:"8h"});}

exports.register=async(req,res)=>{
 try{
  const {name,email,password,phone}=req.body;
  if(!name||!email||!password) return res.status(400).json({success:false,message:"Name, email and password are required"});
  const [exists]=await pool.query("SELECT id FROM users WHERE email=?",[email]);
  if(exists.length) return res.status(409).json({success:false,message:"Email already registered"});
  const hash=await bcrypt.hash(password,12);
  const [r]=await pool.query("INSERT INTO users(name,email,password,phone,role) VALUES(?,?,?,?,?)",[name,email,hash,phone||null,"victim"]);
  const user={id:r.insertId,name,email,role:"victim"};
  res.status(201).json({success:true,user,token:token(user)});
 }catch(e){console.error(e);res.status(500).json({success:false,message:"Registration failed"});}
};

exports.login=async(req,res)=>{
 try{
  const {email,password}=req.body;
  const [rows]=await pool.query("SELECT * FROM users WHERE email=?",[email]);
  if(!rows.length) return res.status(401).json({success:false,message:"Invalid email or password"});
  const u=rows[0], ok=await bcrypt.compare(password,u.password);
  if(!ok) return res.status(401).json({success:false,message:"Invalid email or password"});
  const user={id:u.id,name:u.name,email:u.email,phone:u.phone,role:u.role,badge_no:u.badge_no,department:u.department};
  res.json({success:true,user,token:token(user)});
 }catch(e){console.error(e);res.status(500).json({success:false,message:"Login failed"});}
};
