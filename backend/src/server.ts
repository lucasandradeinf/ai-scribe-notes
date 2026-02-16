import dotenv from "dotenv";
import { app } from "./app";
import cors from "cors";

dotenv.config();

const PORT = 3000;

app.use(cors());

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
