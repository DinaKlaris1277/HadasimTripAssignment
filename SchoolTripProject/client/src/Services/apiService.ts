import axios from 'axios';

const API_URL = 'http://localhost:5000/api';

// בונה header עם תעודת זהות המורה לצורך אימות
const authHeader = (teacherId: string) => ({ headers: { authorization: teacherId } });

// רישום תלמידה חדשה
export const registerStudent = async (data: any) => axios.post(`${API_URL}/students`, data);

// רישום מורה חדשה
export const registerTeacher = async (data: any) => axios.post(`${API_URL}/teachers`, data);

// התחברות מורה לפי תעודת זהות
export const loginTeacher = async (idNumber: string) => axios.get(`${API_URL}/teachers/${idNumber}`);

// שליפת תלמידות הכיתה של המורה
export const getClassStudents = async (className: string, teacherId: string) =>
  axios.get(`${API_URL}/teachers/class/${className}`, authHeader(teacherId));

// שליחת עדכון מיקום תלמידה לשרת
export const sendLocationUpdate = async (data: any, teacherId: string) =>
  axios.post(`${API_URL}/locations`, data, authHeader(teacherId));
