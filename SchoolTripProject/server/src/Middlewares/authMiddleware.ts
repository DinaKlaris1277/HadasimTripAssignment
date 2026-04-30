import { Request, Response, NextFunction } from "express";
import { Teacher } from "../Models_Service/Teacher/teacherModel";

// מידלוור שמוודא שהמשתמש הוא מורה רשומה
export const teacherOnly = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const idNumber = req.headers["authorization"];
    if (!idNumber) return res.status(401).json({ message: "לא סופקה תעודת זהות" });
    const isTeacher = await Teacher.findOne({ idNumber });
    if (!isTeacher) return res.status(403).json({ message: "גישה מותרת למורות בלבד" });
    next();
  } catch (error) {
    res.status(500).json({ message: "שגיאת אימות", error });
  }
};
