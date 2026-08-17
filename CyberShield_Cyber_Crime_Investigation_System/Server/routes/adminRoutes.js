const router=require("express").Router();
const auth=require("../middleware/authMiddleware"),role=require("../middleware/roleMiddleware"),c=require("../controllers/adminController");
router.use(auth,role("admin"));
router.get("/stats",c.stats); router.get("/users",c.users); router.get("/audit-logs",c.auditLogs); router.post("/staff",c.createStaff); router.patch("/users/:id",c.updateUser); router.delete("/users/:id",c.deleteUser);
module.exports=router;
