// Exam registry. Add a new exam by writing a builder and listing it here.
import * as ielts from "./ielts.js";
import * as eiken from "./eiken.js";
import * as toefl from "./toefl.js";
import { makeRng } from "./common.js";

export const EXAMS = [
  { ...ielts.meta, build: ielts.build },
  { ...eiken.meta2, build: eiken.build2 },
  { ...eiken.metaPre1, build: eiken.buildPre1 },
  { ...toefl.meta, build: toefl.build },
];

export function findExam(id) {
  const e = EXAMS.find((x) => x.id === id);
  if (!e) throw new Error("unknown exam: " + id);
  return e;
}

// loadJson: (filename) => Promise<object>   (fetch in the browser, fs in Node)
export async function buildPaper(id, mode, loadJson, seed) {
  const exam = findExam(id);
  const bank = await loadJson(exam.bank);
  return exam.build(bank, makeRng(seed), mode);
}
