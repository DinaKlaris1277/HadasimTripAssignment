import React, { useState } from 'react';
import './App.css';
import { registerStudent, registerTeacher, loginTeacher } from './Services/apiService';
import RegisterForm from './Components/RegisterForm';
import StudentList from './Components/StudentList';
import MapView from './Components/MapView';

function App() {
  const [user,      setUser]      = useState<any>(null);
  const [loginId,   setLoginId]   = useState('');
  const [showLogin, setShowLogin] = useState(false);
  const [showMap,   setShowMap]   = useState(false);

  const handleLogin = async () => {
    try {
      const res = await loginTeacher(loginId);
      localStorage.setItem('teacherId', loginId);
      setUser({ ...res.data, type: 'teacher' });
      setShowLogin(false);
    } catch {
      alert('מורה לא נמצאה');
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('teacherId');
    setUser(null);
    setShowMap(false);
  };

  return (
    <div className="app-container">
      <div className="top-bar">
        {!user && (
          <button className="secondary" onClick={() => setShowLogin(!showLogin)}>
            {showLogin ? 'ביטול' : 'התחברות מורה'}
          </button>
        )}
        {user && (
          <button className="secondary" onClick={handleLogout}>התנתקות</button>
        )}
      </div>

      {showLogin && !user && (
        <div className="card" style={{ position: 'absolute', top: 48, right: 14, width: 220, zIndex: 100 }}>
          <input placeholder="תעודת זהות" value={loginId} onChange={e => setLoginId(e.target.value)} />
          <button onClick={handleLogin}>כניסה</button>
        </div>
      )}

      <h1>מערכת ניהול טיול שנתי</h1>

      <main className="main-layout">
        {!user ? (
          <>
            <RegisterForm title="רישום תלמידה" onSubmit={data => registerStudent(data).then(() => alert('תלמידה נרשמה!')).catch((err: any) => { throw err; })} />
            <RegisterForm title="רישום מורה"   onSubmit={data => registerTeacher(data).then(() => alert('מורה נרשמה!')).catch((err: any) => { throw err; })} />
          </>
        ) : (
          <div className="card" style={{ width: '95vw', maxWidth: 1300 }}>
            <h2>שלום, {user.firstName} {user.lastName}</h2>
            <StudentList className={user.className} teacherId={user.idNumber} />
            <button style={{ marginTop: 16 }} onClick={() => setShowMap(!showMap)}>
              {showMap ? 'הסתר מפה' : 'הצג מפה'}
            </button>
            {showMap && <MapView teacherId={user.idNumber} className={user.className} />}
          </div>
        )}
      </main>
    </div>
  );
}

export default App;
