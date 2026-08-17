const router=require("express").Router();
const auth=require("../middleware/authMiddleware"),role=require("../middleware/roleMiddleware"),c=require("../controllers/evidenceController");
const upload=require("../middleware/uploadMiddleware");
router.use(auth);
router.post("/upload",role("victim","officer","forensic"),upload.single("evidence"),c.upload);
router.patch("/:id/verify",role("forensic","admin"),c.verify);
module.exports=router;
