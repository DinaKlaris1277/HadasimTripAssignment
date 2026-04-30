<div dir="rtl">

# מערכת מעקב לטיול שנתי

מערכת מבוססת Web לניטור וניהול מיקומי תלמידות בטיול שנתי בזמן אמת.  
פרויקט גמר במסגרת מגמת תקשוב, תוכנית הדסים.

## טכנולוגיות

- **Backend:** Node.js, Express 5, TypeScript, Mongoose, Socket.io
- **Frontend:** React 19, TypeScript, Leaflet, Socket.io-client
- **DB:** MongoDB

## הוראות הרצה

וודאו ששרת ה־`mongod` רץ ברקע לפני תחילת העבודה.

### שרת (Server)

```bash
cd server
npm install
npm run dev
```

השרת יעלה בכתובת: http://localhost:5000

### לקוח (Client)

```bash
cd client
npm install
npm start
```

האפליקציה תעלה בכתובת: http://localhost:3000


## הגדרות סביבה

בתיקיית `server` יש ליצור קובץ `.env` עם הערכים הבאים:

```env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/SchoolTrip
```


## הנחות עבודה ומגבלות

- **סביבת עבודה:** המערכת מותאמת להרצה מקומית בלבד.
- **אימות משתמשים:** מבוסס על בדיקת ת"ז אל מול מסד הנתונים (ללא מנגנון JWT).
- **ניהול התראות:** סף המרחק להתרעה על חריגה מוגדר כערך קבוע (Hardcoded) של 3 ק"מ בקוד המקור.
- **תשתית תקשורת:** המערכת פועלת על גבי פרוטוקול HTTP (ללא הצפנת SSL/TLS), בהתאם לצרכי הפיתוח.
- **אבטחה:** בסיס הנתונים מוגדר ללא שם משתמש וסיסמה (לצורכי נוחות פיתוח).

## צילומי מסך

**מסך רישום**  
<img width="1911" height="914" alt="image" src="https://github.com/user-attachments/assets/00141fb6-95f7-4bf1-a439-3bc456b8200b" />

**מסך של המורה**  
<img width="1916" height="908" alt="image" src="https://github.com/user-attachments/assets/eb185487-533c-463d-ba6a-630939a48e29" />

**מפת מיקומי תלמידות**  
<img width="1897" height="910" alt="image" src="https://github.com/user-attachments/assets/5a32e808-0471-4b74-b0aa-ef8b1ff79b70" />

</div>
