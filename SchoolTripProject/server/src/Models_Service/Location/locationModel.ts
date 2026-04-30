import mongoose, { Schema, Document } from "mongoose";

interface DMS {
  Degrees: string;
  Minutes: string;
  Seconds: string;
}

export interface ILocation extends Document {
  ID: string;
  Coordinates: {
    Longitude: DMS;
    Latitude:  DMS;
  };
  Time: string;
}

// סכמת DMS (מעלות/דקות/שניות) לקואורדינטות
const DMSSchema = new Schema({ Degrees: String, Minutes: String, Seconds: String }, { _id: false });

// סכמת מיקום עם ID ייחודי, קואורדינטות וזמן
const LocationSchema: Schema<ILocation> = new Schema({
  ID: { type: String, required: true, unique: true },
  Coordinates: {
    Longitude: { type: DMSSchema, required: true },
    Latitude:  { type: DMSSchema, required: true },
  },
  Time: { type: String, required: true },
});

// מודל Mongoose למיקום
export const Location = mongoose.model<ILocation>("Location", LocationSchema);
