require("dotenv").config();
const bcrypt=require("bcryptjs"),pool=require("./config/db");
(async()=>{
 try{
  const email="admin@cybershield.local",password="Admin@123";
  const [rows]=await pool.query("SELECT id FROM users WHERE email=?",[email]);
  if(rows.length){console.log("Admin already exists:",email);process.exit();}
  const hash=await bcrypt.hash(password,12);
  await pool.query("INSERT INTO users(name,email,password,role,department) VALUES(?,?,?,?,?)",["System Administrator",email,hash,"admin","CyberShield Administration"]);
  console.log("Admin created:",email,"password:",password);
 }catch(e){console.error(e)}finally{await pool.end();}
})();
