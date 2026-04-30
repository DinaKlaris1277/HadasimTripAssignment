import React, { useState } from 'react';

interface Props {
  title: string;
  onSubmit: (data: any) => void;
}

// מאתחלת שדות הטופס לערכים ריקים
const empty = { firstName: '', lastName: '', idNumber: '', className: '' };

// קומפוננטת טופס רישום גנרית למורה ולתלמידה
const RegisterForm: React.FC<Props> = ({ title, onSubmit }) => {
  const [formData, setFormData] = useState(empty);

  // מונעת שליחה עם תעודת זהות לא תקינה ומאפסת את הטופס לאחר הצלחה
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!/^\d{9}$/.test(formData.idNumber)) {
      alert('תעודת זהות חייבת להכיל בדיוק 9 ספרות');
      return;
    }
    try {
      await onSubmit(formData);
      setFormData(empty);
    } catch (err: any) {
      alert(err?.response?.data?.message || 'שגיאה ברישום');
    }
  };

  // מעדכנת שדה בודד ב-state של הטופס
  const update = (field: string) => (e: React.ChangeEvent<HTMLInputElement>) =>
    setFormData({ ...formData, [field]: e.target.value });

  return (
    <div className="card" style={{ width: 280 }}>
      <h3>{title}</h3>
      <form onSubmit={handleSubmit}>
        <input placeholder="שם פרטי"               value={formData.firstName} onChange={update('firstName')} />
        <input placeholder="שם משפחה"              value={formData.lastName}  onChange={update('lastName')} />
        <input placeholder="תעודת זהות (9 ספרות)"  value={formData.idNumber}  maxLength={9}
               onChange={e => setFormData({ ...formData, idNumber: e.target.value.replace(/\D/g, '') })} />
        <input placeholder="כיתה"                  value={formData.className} onChange={update('className')} />
        <button type="submit">שלח רישום</button>
      </form>
    </div>
  );
};

export default RegisterForm;
