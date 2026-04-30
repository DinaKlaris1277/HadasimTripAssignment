import React, { useEffect } from 'react';
import { sendLocationUpdate } from '../Services/apiService';

interface Props {
  studentId: string;
  teacherId: string;
}

// ממירה קואורדינטה עשרונית לפורמט DMS
const decimalToDMS = (decimal: number) => {
  const degrees = Math.floor(decimal);
  const minutesFloat = (decimal - degrees) * 60;
  const minutes = Math.floor(minutesFloat);
  const seconds = Math.floor((minutesFloat - minutes) * 60);
  return { Degrees: String(degrees), Minutes: String(minutes), Seconds: String(seconds) };
};

// קומפוננטה ששולחת את מיקום התלמידה לשרת כל דקה
const LocationTracker: React.FC<Props> = ({ studentId, teacherId }) => {
  useEffect(() => {
    const track = () => {
      if (!navigator.geolocation) {
        return;
      }
      navigator.geolocation.getCurrentPosition(
        async (position) => {
          const { latitude, longitude } = position.coords;
          try {
            await sendLocationUpdate({
              ID: studentId,
              Coordinates: {
                Latitude:  decimalToDMS(latitude),
                Longitude: decimalToDMS(longitude),
              },
              Time: new Date().toISOString(),
            }, teacherId);
          } catch {}
        },
        () => {}
      );
    };

    track();
    const interval = setInterval(track, 60000);
    return () => clearInterval(interval);
  }, [studentId, teacherId]);

  return null;
};

export default LocationTracker;
