import React, { useEffect, useState } from 'react';
import { getClassStudents } from '../Services/apiService';

// קומפוננטה המציגה רשימת תלמידות לפי כיתה
const StudentList: React.FC<{ className: string; teacherId: string }> = ({ className, teacherId }) => {
  const [students, setStudents] = useState<any[]>([]);

  useEffect(() => {
    getClassStudents(className, teacherId)
      .then(res => setStudents(res.data))
      .catch(() => {});
  }, [className, teacherId]);

  return (
    <div className="student-list">
      <h3>רשימת תלמידות - כיתה {className}'</h3>
      {students.length === 0 ? (
        <p>אין עדיין תלמידות רשומות בכיתה זו.</p>
      ) : (
        <table>
          <thead>
            <tr>
              <th>#</th>
              <th>שם פרטי</th>
              <th>שם משפחה</th>
              <th>תעודת זהות</th>
            </tr>
          </thead>
          <tbody>
            {students.map((s, i) => (
              <tr key={s._id}>
                <td>{i + 1}</td>
                <td>{s.firstName}</td>
                <td>{s.lastName}</td>
                <td>{s.idNumber}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
};

export default StudentList;
