import fs from "fs";
import path from "path";

const DATA_FILE = path.join(process.cwd(), "data", "weeks.json");

export type Entry = {
  id: string;
  title: string;
  pdfUrl: string;
  createdAt: string;
};

export type Week = {
  id: string;
  slug: string;
  parshaName: string;
  published: boolean;
  entries: Entry[];
};

export function getWeeks(): Week[] {
  if (!fs.existsSync(DATA_FILE)) {
    fs.mkdirSync(path.dirname(DATA_FILE), { recursive: true });
    fs.writeFileSync(DATA_FILE, "[]", "utf-8");
  }
  const raw = fs.readFileSync(DATA_FILE, "utf-8");
  return JSON.parse(raw) as Week[];
}

export function saveWeeks(weeks: Week[]): void {
  fs.writeFileSync(DATA_FILE, JSON.stringify(weeks, null, 2), "utf-8");
} 
