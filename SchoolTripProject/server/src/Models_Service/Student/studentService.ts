import { Student, IStudent } from "./studentModel";
import { Teacher } from "../Teacher/teacherModel";

// יוצרת תלמידה חדשה לאחר בדיקת כפילות תעודת זהות
export const createStudent = async (studentData: Partial<IStudent>) => {
  const existingTeacher = await Teacher.findOne({ idNumber: studentData.idNumber });
  const existingStudent = await Student.findOne({ idNumber: studentData.idNumber });
  if (existingTeacher || existingStudent) throw new Error("תעודת זהות קיימת כבר במערכת");
  const student = new Student(studentData);
  return await student.save();
};

// מחזירה את כל התלמידות מבסיס הנתונים
export const getAllStudents = async () => await Student.find();

// מחזירה תלמידה לפי תעודת זהות
export const getStudentById = async (idNumber: string) => {
  const student = await Student.findOne({ idNumber });
  if (!student) throw new Error("תלמידה לא נמצאה");
  return student;
};
