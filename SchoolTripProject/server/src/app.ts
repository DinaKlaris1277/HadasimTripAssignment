import express, { Application } from "express";
import cors from "cors";
import { createServer } from "http";
import { Server } from "socket.io";
import studentRouter from "./Routers/studentRouter";
import teacherRouter from "./Routers/teacherRouter";
import locationRouter from "./Routers/locationRouter";

const app: Application = express();
const httpServer = createServer(app);

// הגדרת Socket.IO עם תמיכה ב-CORS
const io = new Server(httpServer, {
  cors: {
    origin: "http://localhost:3000",
    methods: ["GET", "POST"]
  }
});

// הגדרת מידלוורים ונתיבי API
app.use(cors());
app.use(express.json());

// נתיבי ה-API
app.use("/api/students",  studentRouter);
app.use("/api/teachers",  teacherRouter);
app.use("/api/locations", locationRouter);

// חיבור מורה לחדר Socket לפי תעודת זהות
io.on("connection", (socket) => {
  const teacherId = socket.handshake.auth.teacherId;
  if (teacherId) socket.join(`teacher_${teacherId}`);
});

// שליחת עדכון מיקום למורה ספציפית
export const sendLocationUpdate = (teacherId: string, locationData: any) => {
  io.to(`teacher_${teacherId}`).emit("locationUpdate", locationData);
};

export { io, httpServer };
export default app;
