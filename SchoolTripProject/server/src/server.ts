import { httpServer } from "./app";
import connectDB from "./Utils/connectDB";
import dotenv from "dotenv";

dotenv.config();

const PORT = process.env.PORT || 5000;

// התחברות למסד הנתונים והפעלת השרת
connectDB().then(() => {
  httpServer.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
  });
}).catch(err => {
  console.error("Failed to connect to DB:", err);
});
