import { Teacher, ITeacher } from "./teacherModel";
import { Student } from "../Student/studentModel";

// יוצרת מורה חדשה לאחר בדיקת כפילות תעודת זהות
export const createTeacher = async (teacherData: Partial<ITeacher>) => {
  const existingStudent = await Student.findOne({ idNumber: teacherData.idNumber });
  const existingTeacher = await Teacher.findOne({ idNumber: teacherData.idNumber });
  if (existingStudent || existingTeacher) throw new Error("תעודת זהות קיימת כבר במערכת");
  const teacher = new Teacher(teacherData);
  return await teacher.save();
};

// מחזירה את כל המורות מבסיס הנתונים
export const getAllTeachers = async () => await Teacher.find();

// מחזירה מורה לפי תעודת זהות
export const getTeacherById = async (idNumber: string) => {
  const teacher = await Teacher.findOne({ idNumber });
  if (!teacher) throw new Error("מורה לא נמצאה");
  return teacher;
};
