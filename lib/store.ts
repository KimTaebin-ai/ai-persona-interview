import { promises as fs } from "fs";
import path from "path";
import type { Persona, Interview } from "./types";
import { SEED_PERSONAS } from "./seed";

// §3 저장: 로컬 단독이므로 ./data/*.json. 과설계 금지.
const DATA_DIR = path.join(process.cwd(), "data");
const PERSONAS_FILE = path.join(DATA_DIR, "personas.json");
const INTERVIEWS_FILE = path.join(DATA_DIR, "interviews.json");

async function ensureDir() {
  await fs.mkdir(DATA_DIR, { recursive: true });
}

async function readJson<T>(file: string, fallback: T): Promise<T> {
  try {
    const raw = await fs.readFile(file, "utf-8");
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

async function writeJson(file: string, data: unknown) {
  await ensureDir();
  await fs.writeFile(file, JSON.stringify(data, null, 2), "utf-8");
}

// ----- Personas -----
export async function getPersonas(): Promise<Persona[]> {
  return readJson<Persona[]>(PERSONAS_FILE, []);
}

export async function savePersona(persona: Persona): Promise<Persona> {
  const personas = await getPersonas();
  const idx = personas.findIndex((p) => p.id === persona.id);
  if (idx >= 0) personas[idx] = persona;
  else personas.push(persona);
  await writeJson(PERSONAS_FILE, personas);
  return persona;
}

// 시드 페르소나(민준·동현) + 저장된 페르소나를 합쳐서 반환. 저장본이 우선.
export async function listAllPersonas(): Promise<Persona[]> {
  const stored = await getPersonas();
  const storedIds = new Set(stored.map((p) => p.id));
  const seeds = SEED_PERSONAS.filter((p) => !storedIds.has(p.id));
  return [...seeds, ...stored];
}

export async function getPersona(id: string): Promise<Persona | undefined> {
  const all = await listAllPersonas();
  return all.find((p) => p.id === id);
}

export async function deletePersona(id: string): Promise<void> {
  const personas = await getPersonas();
  await writeJson(
    PERSONAS_FILE,
    personas.filter((p) => p.id !== id)
  );
}

// ----- Interviews -----
export async function getInterviews(): Promise<Interview[]> {
  return readJson<Interview[]>(INTERVIEWS_FILE, []);
}

export async function getInterview(id: string): Promise<Interview | undefined> {
  const interviews = await getInterviews();
  return interviews.find((i) => i.id === id);
}

export async function saveInterview(interview: Interview): Promise<Interview> {
  const interviews = await getInterviews();
  const idx = interviews.findIndex((i) => i.id === interview.id);
  if (idx >= 0) interviews[idx] = interview;
  else interviews.push(interview);
  await writeJson(INTERVIEWS_FILE, interviews);
  return interview;
}
