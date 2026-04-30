import mongoose, { Schema, Document } from "mongoose";

export interface IStudent extends Document {
  firstName: string;
  lastName:  string;
  idNumber:  string;
  className: string;
}

// סכמת תלמידה עם שדות חובה
const StudentSchema: Schema<IStudent> = new Schema({
  firstName: { type: String, required: true },
  lastName:  { type: String, required: true },
  idNumber:  { type: String, required: true, unique: true },
  className: { type: String, required: true },
});

// מודל Mongoose לתלמידה
export const Student = mongoose.model<IStudent>("Student", StudentSchema);
