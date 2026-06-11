import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import mongoose from "mongoose";
import path from "path";
import { fileURLToPath } from "url";
import todoRouter from "./routes/todos.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

dotenv.config({ path: path.join(__dirname, ".env") });

const app = express();
const PORT = process.env.PORT || 5000;
const MONGODB_URI = process.env.MONGODB_URI;

if (!MONGODB_URI) {
  console.error("MONGODB_URI가 설정되지 않았습니다. .env 파일을 확인해 주세요.");
  process.exit(1);
}

app.use(cors());
app.use(express.json());
app.use("/api/todos", todoRouter);

mongoose
  .connect(MONGODB_URI)
  .then(() => {
    console.log("연결 성공");
    app.listen(PORT, () => console.log(`http://localhost:${PORT}`));
  })
  .catch((err) => {
    console.error("MongoDB 연결 실패:", err.message);
    process.exit(1);
  });
