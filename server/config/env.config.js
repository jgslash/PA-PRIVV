import dotenv from "dotenv";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Try multiple likely locations so dev runs from root or server folder both work
const candidates = [
  path.resolve(process.cwd(), ".env"), // when starting from project root
  path.resolve(__dirname, "../.env"),  // when .env is in server/.env
  path.resolve(__dirname, "../../.env"), // when .env is in PixelArea/.env
];

for (const p of candidates) {
  const result = dotenv.config({ path: p });
  if (!result.error) break;
}