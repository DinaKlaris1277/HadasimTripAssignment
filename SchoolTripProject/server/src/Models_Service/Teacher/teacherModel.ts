import mongoose, { Schema, Document } from "mongoose";

export interface ITeacher extends Document {
  firstName: string;
  lastName:  string;
  idNumber:  string;
  className: string;
}

// סכמת מורה עם שדות חובה
const teacherSchema: Schema<ITeacher> = new Schema({
  firstName: { type: String, required: true },
  lastName:  { type: String, required: true },
  idNumber:  { type: String, required: true, unique: true },
  className: { type: String, required: true },
});

// מודל Mongoose למורה
export const Teacher = mongoose.model<ITeacher>("Teacher", teacherSchema);
