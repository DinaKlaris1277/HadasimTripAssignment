import React, { useEffect, useRef, useState } from 'react';
import { MapContainer, TileLayer, useMap } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { io, Socket } from 'socket.io-client';
import { getClassStudents } from '../Services/apiService';

// ממירה קואורדינטה מפורמט DMS (מעלות/דקות/שניות) לעשרוני
const dmsToDecimal = (dms: { Degrees: string; Minutes: string; Seconds: string }): number =>
  parseFloat(dms.Degrees) + parseFloat(dms.Minutes) / 60 + parseFloat(dms.Seconds) / 3600;

// ממירה קואורדינטה עשרונית לפורמט DMS (מעלות/דקות/שניות)
const decimalToDMS = (decimal: number) => {
  const degrees = Math.floor(decimal);
  const minutesFloat = (decimal - degrees) * 60;
  const minutes = Math.floor(minutesFloat);
  const seconds = ((minutesFloat - minutes) * 60).toFixed(2);
  return { Degrees: String(degrees), Minutes: String(minutes), Seconds: String(seconds) };
};

// מחשבת מרחק בקילומטרים בין שתי נקודות GPS
const getDistanceKm = (lat1: number, lng1: number, lat2: number, lng2: number) => {
  const R = 6371;
  const dLat = (lat2 - lat1) * Math.PI / 180;
  const dLng = (lng2 - lng1) * Math.PI / 180;
  const a = Math.sin(dLat / 2) ** 2 + Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) * Math.sin(dLng / 2) ** 2;
  return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
};

interface LocationData {
  ID: string;
  Coordinates: {
    Longitude: { Degrees: string; Minutes: string; Seconds: string };
    Latitude: { Degrees: string; Minutes: string; Seconds: string };
  };
  Time: string;
}

interface DistanceAlert {
  studentId: string;
  studentName: string;
  distance: string;
}

// בונה אייקון מרקר עם שם התלמידה, אדום אם רחוקה וכחול אם קרובה
const buildIcon = (id: string, isFar: boolean) => L.divIcon({
  className: '',
  html: `<div style="position:relative;display:inline-block">
    <svg width="25" height="41" viewBox="0 0 25 41" xmlns="http://www.w3.org/2000/svg">
      <path d="M12.5 0C5.6 0 0 5.6 0 12.5C0 21.9 12.5 41 12.5 41C12.5 41 25 21.9 25 12.5C25 5.6 19.4 0 12.5 0Z" fill="${isFar ? '#d32f2f' : '#2563eb'}"/>
      <circle cx="12.5" cy="12.5" r="5" fill="white"/>
    </svg>
    <div style="position:absolute;top:-22px;left:50%;transform:translateX(-50%);background:${isFar ? '#d32f2f' : '#1e3a5f'};color:#fff;border-radius:3px;padding:2px 6px;font-size:12px;font-weight:bold;white-space:nowrap">${id}</div>
  </div>`,
  iconSize: [25, 41],
  iconAnchor: [12, 41]
});

interface MarkerManagerProps {
  markersRef: React.MutableRefObject<Map<string, L.Marker>>;
  useSimulator: boolean;
  studentIds: string[];
  setAlerts: React.Dispatch<React.SetStateAction<DistanceAlert[]>>;
  teacherCenter: [number, number];
}

// קומפוננטה שמנהלת את המרקרים על המפה ומאזינה לעדכוני מיקום
const MarkerManager: React.FC<MarkerManagerProps> = ({
  markersRef, useSimulator, studentIds, setAlerts, teacherCenter
}) => {
  const map = useMap();

  useEffect(() => {
    let socket: Socket | null = null;

    const handleLocationUpdate = (data: LocationData, isFar = false) => {
      const lat = dmsToDecimal(data.Coordinates.Latitude);
      const lng = dmsToDecimal(data.Coordinates.Longitude);
      const existing = markersRef.current.get(data.ID);

      if (existing) {
        existing.remove();
        markersRef.current.delete(data.ID);
      }
      const marker = L.marker([lat, lng], { icon: buildIcon(data.ID, isFar) })
        .bindPopup(`תלמידה: ${data.ID}<br />זמן: ${new Date(data.Time).toLocaleTimeString()}`)
        .addTo(map);
      markersRef.current.set(data.ID, marker);
    };

    const markFar = (studentId: string, studentName: string, distance: string) => {
      setAlerts(prev => [...prev.filter(a => a.studentId !== studentId), { studentId, studentName, distance }]);
    };

    if (!useSimulator) {
      socket = io('http://localhost:5000', {
        auth: { teacherId: localStorage.getItem('teacherId') || '' }
      });
      socket.on('locationUpdate', handleLocationUpdate);
      socket.on('distanceAlert', (alert: DistanceAlert) => {
        markFar(alert.studentId, alert.studentName, alert.distance);
        markersRef.current.get(alert.studentId)?.setIcon(buildIcon(alert.studentId, true));
      });
    } else {
      if (studentIds.length === 0) return;

      const simulateLocation = (studentId: string): LocationData => {
        const isFar = Math.random() < 0.1;
        const sign = () => Math.random() > 0.5 ? 1 : -1;
        const farOffset = 0.03 + Math.random() * 0.05;
        const latOffset = isFar ? sign() * farOffset : (Math.random() - 0.5) * 0.01;
        const lngOffset = isFar ? sign() * farOffset : (Math.random() - 0.5) * 0.01;
        return {
          ID: studentId,
          Coordinates: {
            Latitude: decimalToDMS(teacherCenter[0] + latOffset),
            Longitude: decimalToDMS(teacherCenter[1] + lngOffset)
          },
          Time: new Date().toISOString()
        };
      };

      const processLocation = (data: LocationData) => {
        const lat = dmsToDecimal(data.Coordinates.Latitude);
        const lng = dmsToDecimal(data.Coordinates.Longitude);
        const dist = getDistanceKm(teacherCenter[0], teacherCenter[1], lat, lng);
        if (dist >= 3) {
          markFar(data.ID, data.ID, dist.toFixed(2));
        } else {
          setAlerts(prev => prev.filter(a => a.studentId !== data.ID));
        }
        handleLocationUpdate(data, dist >= 3);
      };

      studentIds.forEach(id => processLocation(simulateLocation(id)));
      const interval = setInterval(() => {
        studentIds.forEach(id => processLocation(simulateLocation(id)));
      }, 60000);

      return () => clearInterval(interval);
    }

    return () => {
      socket?.off('locationUpdate');
      socket?.off('distanceAlert');
      socket?.disconnect();
    };
  }, [map, markersRef, useSimulator, studentIds, teacherCenter]);

  return null;
};

// קומפוננטת המפה הראשית המציגה את מיקומי התלמידות
const MapView: React.FC<{ teacherId: string; className: string; useSimulator?: boolean }> = ({
  teacherId, className, useSimulator = true
}) => {
  const markersRef = useRef<Map<string, L.Marker>>(new Map());
  const [center, setCenter] = useState<[number, number]>([31.7683, 35.2137]);
  const [studentIds, setStudentIds] = useState<string[]>([]);
  const [alerts, setAlerts] = useState<DistanceAlert[]>([]);

  useEffect(() => {
    getClassStudents(className, teacherId)
      .then(res => setStudentIds(res.data.map((s: any) => s.idNumber)))
      .catch(() => { });
  }, [className, teacherId]);

  useEffect(() => {
    navigator.geolocation?.getCurrentPosition(
      pos => setCenter([pos.coords.latitude, pos.coords.longitude]),
      () => { }
    );
  }, []);

  useEffect(() => {
    return () => {
      markersRef.current.forEach(m => m.remove());
      markersRef.current.clear();
    };
  }, []);

  return (
    <div className="map-wrapper">
      {alerts.map(a => (
        <div key={a.studentId} className="alert danger">
          {a.studentName} רחוקה {a.distance} ק"מ ממך!
          <button onClick={() => setAlerts(prev => prev.filter(x => x.studentId !== a.studentId))}>✕</button>
        </div>
      ))}

      <div className="map-container">
        <MapContainer center={center} zoom={13} style={{ height: '100%', width: '100%' }}>
          <TileLayer
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          />
          <MarkerManager
            markersRef={markersRef}
            useSimulator={useSimulator}
            studentIds={studentIds}
            setAlerts={setAlerts}
            teacherCenter={center}
          />
        </MapContainer>
      </div>
    </div>
  );
};

export default MapView;
