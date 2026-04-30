import express, { Request, Response } from "express";
import { upsertLocation, getAllLocations } from "../Models_Service/Location/locationService";
import { sendLocationUpdate, io } from "../app";
import { Student } from "../Models_Service/Student/studentModel";

const router = express.Router();

// ממיר קואורדינטות מפורמט DMS לעשרוני
const dmsToDecimal = (dms: { Degrees: string; Minutes: string; Seconds: string }) =>
  parseFloat(dms.Degrees) + parseFloat(dms.Minutes) / 60 + parseFloat(dms.Seconds) / 3600;

// מחשב מרחק בק"מ בין שתי נקודות
const getDistanceKm = (lat1: number, lng1: number, lat2: number, lng2: number) => {
  const R = 6371;
  const dLat = (lat2 - lat1) * Math.PI / 180;
  const dLng = (lng2 - lng1) * Math.PI / 180;
  const a = Math.sin(dLat/2)**2 + Math.cos(lat1*Math.PI/180) * Math.cos(lat2*Math.PI/180) * Math.sin(dLng/2)**2;
  return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a));
};

// שמירת מיקום תלמידה, שליחת עדכון למורה ובדיקת מרחק
router.post("/", async (req: Request, res: Response) => {
  try {
    const saved = await upsertLocation(req.body);
    const teacherId = req.headers.authorization as string;

    if (teacherId) {
      sendLocationUpdate(teacherId, req.body);

      const teacherLocation = await getAllLocations()
        .then(locs => locs.find((l: any) => l.ID === teacherId));

      if (teacherLocation) {
        const teacherLat = dmsToDecimal(teacherLocation.Coordinates.Latitude);
        const teacherLng = dmsToDecimal(teacherLocation.Coordinates.Longitude);
        const studentLat = dmsToDecimal(req.body.Coordinates.Latitude);
        const studentLng = dmsToDecimal(req.body.Coordinates.Longitude);
        const dist = getDistanceKm(teacherLat, teacherLng, studentLat, studentLng);

        if (dist > 3) {
          const student = await Student.findOne({ idNumber: req.body.ID });
          const name = student ? `${student.firstName} ${student.lastName}` : req.body.ID;
          io.to(`teacher_${teacherId}`).emit("distanceAlert", {
            studentId: req.body.ID,
            studentName: name,
            distance: dist.toFixed(2)
          });
        }
      }
    }

    res.status(200).json(saved);
  } catch (error) {
    res.status(400).json({ message: "שגיאה בעדכון מיקום", error });
  }
});

// שליפת כל המיקומים השמורים
router.get("/", async (_req: Request, res: Response) => {
  try {
    res.json(await getAllLocations());
  } catch (error) {
    res.status(500).json({ message: "שגיאה בשליפת מיקומים", error });
  }
});

export default router;
