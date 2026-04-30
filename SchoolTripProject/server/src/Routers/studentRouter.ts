import express, { Request, Response } from "express";
import { createStudent, getStudentById, getAllStudents } from "../Models_Service/Student/studentService";
import { teacherOnly } from "../Middlewares/authMiddleware";

const router = express.Router();

// רישום תלמידה חדשה
router.post("/", async (req: Request, res: Response) => {
  try {
    const newStudent = await createStudent(req.body);
    res.status(201).json(newStudent);
  } catch (error: any) {
    res.status(400).json({ message: error.message || "שגיאה ביצירת תלמידה" });
  }
});

// שליפת כל התלמידות – למורות בלבד
router.get("/", teacherOnly, async (_req: Request, res: Response) => {
  try {
    res.json(await getAllStudents());
  } catch (error) {
    res.status(500).json({ message: "שגיאה בשליפת תלמידות", error });
  }
});

// שליפת תלמידה לפי תעודת זהות
router.get("/:idNumber", async (req: Request, res: Response) => {
  try {
    res.json(await getStudentById(req.params.idNumber as string));
  } catch (error: any) {
    res.status(404).json({ message: error.message || "שגיאה בשליפת תלמידה" });
  }
});

export default router;
