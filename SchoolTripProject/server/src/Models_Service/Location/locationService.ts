import { Location, ILocation } from "./locationModel";

// מוסיף או מעדכן מיקום תלמידה בבסיס הנתונים
export const upsertLocation = async (data: Partial<ILocation>) => {
  return await Location.findOneAndUpdate(
    { ID: data.ID },
    data,
    { upsert: true, new: true }
  );
};

// מחזירה את כל המיקומים השמורים
export const getAllLocations = async () => {
  return await Location.find();
};
