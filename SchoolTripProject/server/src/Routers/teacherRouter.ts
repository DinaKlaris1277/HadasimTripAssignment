import express from "express";
import { createTeacher, getAllTeachers, getTeacherById } from "../Models_Service/Teacher/teacherService";
import { Student } from "../Models_Service/Student/studentModel";
import { teacherOnly } from "../Middlewares/authMiddleware";

const router = express.Router();

// יצירת מורה חדשה
router.post("/", async (req, res) => {
  try {
    const teacher = await createTeacher(req.body);
    res.status(201).json(teacher);
  } catch (error: any) {
    res.status(400).json({ message: error.message || "שגיאה ביצירת מורה" });
  }
});

// שליפת כל המורות
router.get("/", teacherOnly, async (_req, res) => {
  try {
    res.json(await getAllTeachers());
  } catch (error) {
    res.status(500).json({ message: "שגיאה בשליפת מורות", error });
  }
});

// שליפת תלמידות לפי כיתה
router.get("/class/:className", teacherOnly, async (req, res) => {
  try {
    const students = await Student.find({ className: req.params.className });
    res.json(students);
  } catch (error) {
    res.status(500).json({ message: "שגיאה בשליפת תלמידות", error });
  }
});

// שליפת מורה לפי תעודת זהות
router.get("/:idNumber", async (req, res) => {
  try {
    res.json(await getTeacherById(req.params.idNumber));
  } catch (error: any) {
    res.status(404).json({ message: error.message || "שגיאה בשליפת מורה" });
  }
});

export default router;
