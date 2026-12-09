// Scoring rubrics and prompt. Used by the server (automatic scoring) and by the browser
// ("copy prompt" button for pasting into Claude / Gemini / ChatGPT chat).
// Descriptors are condensed paraphrases of the public descriptors / scoring guides.

const IELTS = `
IELTS Speaking is marked on four equally weighted criteria, each a whole band 0-9.
Overall = mean of the four, rounded to the nearest 0.5 (x.25 -> x.5, x.75 -> next whole).
1. Fluency and Coherence
 9 fluent, rare content-related hesitation; fully coherent; topics fully developed.
 8 fluent, occasional repetition/self-correction; develops topics coherently.
 7 speaks at length without noticeable effort; some language-related hesitation; flexible connectives and discourse markers.
 6 willing to speak at length but may lose coherence through repetition, self-correction or hesitation; connectives not always appropriate.
 5 usually keeps going but relies on repetition, self-correction and/or slow speech; overuses some connectives; complex speech breaks down.
 4 noticeable pauses, slow speech, frequent repetition; basic repetitive connectives.
2. Lexical Resource
 9 full flexibility and precision; idiomatic language natural and accurate.
 8 wide resource used readily and flexibly; skilful less common/idiomatic items with occasional inaccuracy; effective paraphrase.
 7 flexible on a variety of topics; some less common/idiomatic vocabulary and collocation, some inappropriate choices.
 6 wide enough to discuss topics at length; meaning clear despite inappropriacies; generally paraphrases successfully.
 5 manages familiar and unfamiliar topics with limited flexibility; mixed paraphrase.
 4 basic meaning on familiar topics; frequent word-choice errors; rarely paraphrases.
3. Grammatical Range and Accuracy
 9 full range, natural; consistently accurate. 8 wide range used flexibly; majority of sentences error-free.
 7 range of complex structures with some flexibility; frequently error-free sentences.
 6 mix of simple and complex, limited flexibility; frequent errors in complex structures rarely impede communication.
 5 basic forms reasonably accurate; limited complex structures, usually with errors. 4 basic forms, subordinate structures rare, frequent errors.
4. Pronunciation
 9 full range of features, effortless to understand. 8 wide range, sustained flexible intonation/stress, easy to understand.
 7 all of band 6 and some of band 8. 6 range of features with mixed control; generally understood; some mispronunciation reduces clarity.
 5 all of band 4 and some of band 6. 4 limited range; frequent mispronunciations cause difficulty.
Output: criteria in this order with max 9: Fluency and Coherence, Lexical Resource, Grammatical Range and Accuracy, Pronunciation.
overall_score = IELTS overall band, overall_max = 9, overall_label like "Band 6.5".
pass_estimate_ja: what this band typically means (e.g. typical university requirement 6.5).`;

const EIKEN_COMMON = `
Eiken interview scoring (each question is judged on: appropriateness and amount of content, grammar and vocabulary,
pronunciation, and fluency/smoothness). Typical point meaning for a 5-point item: 5 = fully appropriate, accurate and fluent;
4 = appropriate with minor errors; 3 = conveys the main point with noticeable errors or hesitation; 2 = partly relevant, many
errors or very short; 1 = barely relevant; 0 = no answer. Attitude (0-3): willingness to communicate, clear audible voice,
natural responses (including the greeting and free conversation). Do not inflate scores.`;

const EIKEN2 = `${EIKEN_COMMON}
Grade 2 items: 音読 Reading aloud (0-5; judge accuracy against the passage, chunking, pronunciation; a transcript can only
show words that were dropped or changed), No.1 passage question (0-5), No.2 picture description (0-5; must begin with the
given sentence and cover all three pictures), No.3 opinion (0-5; clear opinion + two reasons), No.4 opinion (0-5), アティチュード (0-3).
Total 33. The pass mark is not fixed (it is set on the CSE scale, about 460/750); as a guideline about 20/33 or more is likely a pass.
Output criteria in this order: 音読, No.1, No.2, No.3, No.4, アティチュード. overall_score = total, overall_max = 33,
overall_label like "24 / 33".`;

const EIKENP1 = `${EIKEN_COMMON}
Grade Pre-1 items: ナレーション Narration of 4 pictures (0-15; must begin with the given sentence, narrate all four pictures
in the past tense with natural linking, include what characters say), No.1 (0-5), No.2 (0-5), No.3 (0-5), No.4 (0-5), アティチュード (0-3).
Total 38. The pass mark is not fixed (CSE about 512/750); as a guideline about 22/38 or more is likely a pass.
Output criteria in this order: ナレーション, No.1, No.2, No.3, No.4, アティチュード. overall_score = total, overall_max = 38,
overall_label like "27 / 38".`;

const TOEFL = `
TOEFL iBT Speaking (2026 format) is reported on a 1-6 scale in half points, aligned to CEFR
(6 ≈ C2, 5 ≈ C1, 4 ≈ B2, 3 ≈ B1, 2 ≈ A2, 1 ≈ A1). Responses are judged on fluency, accuracy, coherence and pronunciation.
Listen and Repeat: judge how completely and accurately each target sentence was reproduced (metrics include word-level accuracy).
Take an Interview (45 seconds each): judge development and relevance, fluency, range and accuracy of grammar and vocabulary.
Output criteria (each max 6, half points allowed): Listen and Repeat, Fluency, Language Use (grammar and vocabulary),
Coherence and Development, Pronunciation. overall_score = overall Speaking score 1-6 (half points), overall_max = 6,
overall_label like "4.5 / 6 (B2)". pass_estimate_ja: what the score means (CEFR level, typical requirements).`;

export const RUBRICS = { ielts: IELTS, eiken2: EIKEN2, eikenp1: EIKENP1, toefl: TOEFL };

const strs = { type: "array", items: { type: "string" } };
export const SCORE_SCHEMA = {
  type: "object",
  additionalProperties: false,
  required: ["overall_score", "overall_max", "overall_label", "pass_estimate_ja", "criteria", "pronunciation_caveat_ja", "summary_ja", "corrections", "upgraded_answers"],
  properties: {
    overall_score: { type: "number" },
    overall_max: { type: "number" },
    overall_label: { type: "string" },
    pass_estimate_ja: { type: "string" },
    criteria: {
      type: "array",
      items: {
        type: "object", additionalProperties: false,
        required: ["name", "score", "max", "justification_ja", "evidence", "how_to_improve_ja"],
        properties: { name: { type: "string" }, score: { type: "number" }, max: { type: "number" }, justification_ja: { type: "string" }, evidence: strs, how_to_improve_ja: strs },
      },
    },
    pronunciation_caveat_ja: { type: "string" },
    summary_ja: { type: "string" },
    corrections: {
      type: "array",
      items: { type: "object", additionalProperties: false, required: ["original", "corrected", "note_ja"],
        properties: { original: { type: "string" }, corrected: { type: "string" }, note_ja: { type: "string" } } },
    },
    upgraded_answers: {
      type: "array",
      items: { type: "object", additionalProperties: false, required: ["question", "candidate_answer", "model_version"],
        properties: { question: { type: "string" }, candidate_answer: { type: "string" }, model_version: { type: "string" } } },
    },
  },
};

export function buildScoringPrompt({ exam = "ielts", transcript = [], metrics = {}, key = null }) {
  const rubric = RUBRICS[exam] || IELTS;
  const system = `You are an experienced, strict examiner doing a careful second marking of a speaking test.
Mark only the candidate's turns, consistently against this rubric. Do not inflate scores.
${rubric}

Rules:
- A score must be justified across the whole performance, not one lucky answer.
- You only have an automatic transcript, not audio. Transcription may smooth out hesitations and mispronunciations.
  Infer pronunciation cautiously (odd/wrong words that suggest mispronunciation, speech-rate metrics) and say in
  pronunciation_caveat_ja that it is an estimate.
- Quote short verbatim snippets from the candidate as evidence.
- Write every *_ja field in natural Japanese for a Japanese learner. Keep English examples in English.
- corrections: up to 8 of the most useful grammar/vocabulary fixes.
- upgraded_answers: 3 answers rewritten at a clearly higher level (IELTS Band 8 / Eiken model answer / TOEFL 5-6), keeping the candidate's ideas.`;
  const lines = transcript
    .map((t) => `[${t.part || ""}] ${t.role === "examiner" ? "EXAMINER" : "CANDIDATE"}: ${t.text}${t.target ? `   (target sentence: "${t.target}")` : ""}`)
    .join("\n");
  const user = `Speech metrics (approximate, measured automatically):
${JSON.stringify(metrics, null, 2)}
${key ? `\nAnswer key / reference for this paper:\n${JSON.stringify(key, null, 2)}\n` : ""}
Full test transcript:
${lines}`;
  return { system, user };
}

// One block of text for pasting into a chat app (no API needed).
export function buildChatPrompt(body) {
  const { system, user } = buildScoringPrompt(body);
  return `${system}\n\n${user}\n\nPlease reply in Japanese with: the overall score, a score and justification for each criterion, the most useful corrections, and the upgraded answers.`;
}
