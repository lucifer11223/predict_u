import express from "express";
import { adminLogin } from "../api/admin.api.js";
import { addStudent } from "../api/student.api.js";
import { adminAuth } from "../middleware/adminAuth.js";

const router = express.Router();

router.post("/login", adminLogin);
router.post("/students", adminAuth, addStudent);

export default router;
