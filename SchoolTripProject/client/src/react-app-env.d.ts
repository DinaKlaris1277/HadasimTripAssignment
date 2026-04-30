/// <reference types="react-scripts" />

declare module "*.css";
declare module "*.png";
declare module "*.svg";
declare module "*.jpg";

// הגדרת המודולים שלך כדי שלא יהיו אדומים ב-App.tsx
declare module "./Services/apiService";
declare module "./Components/RegisterForm";
declare module "./Components/StudentList";