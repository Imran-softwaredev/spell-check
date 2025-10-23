import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const args = process.argv.slice(2);
if (args.length < 2) {
  console.error(
    `\nUsage: node spellchecker.js <dictionary.txt> <file-to-check.txt>\n`
  );
  process.exit(1);
}

let [dictionaryPath, filePath] = args;

if (!path.isAbsolute(dictionaryPath))
  dictionaryPath = path.join(__dirname, dictionaryPath);
if (!path.isAbsolute(filePath)) filePath = path.join(__dirname, filePath);

function cleanWord(word) {
  return word
    .replace(/[^a-zA-Z']/g, "")
    .toLowerCase()
    .trim();
}

function levenshtein(a, b) {
  const matrix = Array.from({ length: a.length + 1 }, () =>
    Array(b.length + 1).fill(0)
  );

  for (let i = 0; i <= a.length; i++) matrix[i][0] = i;
  for (let j = 0; j <= b.length; j++) matrix[0][j] = j;

  for (let i = 1; i <= a.length; i++) {
    for (let j = 1; j <= b.length; j++) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      matrix[i][j] = Math.min(
        matrix[i - 1][j] + 1,
        matrix[i][j - 1] + 1,
        matrix[i - 1][j - 1] + cost
      );
    }
  }
  return matrix[a.length][b.length];
}

function getSuggestions(word, dictionary) {
  const candidates = [];
  for (const dictWord of dictionary) {
    const dist = levenshtein(word, dictWord);
    if (dist <= 2) candidates.push({ word: dictWord, dist });
  }
  return candidates
    .sort((a, b) => a.dist - b.dist)
    .slice(0, 5)
    .map((d) => d.word);
}

try {
  const dictionaryData = fs.readFileSync(dictionaryPath, "utf-8");
  const dictionary = new Set(
    dictionaryData
      .split(/\r?\n/)
      .map((w) => w.trim().toLowerCase())
      .filter((w) => w.length > 0)
  );

  const textData = fs.readFileSync(filePath, "utf-8");

  const words = textData.split(/\s+/);

  console.log(`🔍 Checking spelling in: ${filePath}\n`);

  const mistakes = [];

  for (let i = 0; i < words.length; i++) {
    const rawWord = words[i];

    const word = cleanWord(rawWord);

    if (!word) continue;

    if (dictionary.has(word)) continue;

    if (/^[A-Z][a-z]+$/.test(rawWord) && dictionary.has(word.toLowerCase()))
      continue;

    const context = words
      .slice(Math.max(0, i - 3), Math.min(words.length, i + 4))
      .join(" ");
    const suggestions = getSuggestions(word, dictionary);

    mistakes.push({ word: rawWord, context, suggestions });
  }

  if (mistakes.length === 0) {
    console.log("..............No spelling errors found!...............");
  } else {
    console.log(
      ".......................Misspelled words found:...........................\n"
    );
    mistakes.forEach((m) => {
      console.log(`Word: "${m.word}"`);
      console.log(`Context: ...${m.context}...`);
      console.log(
        `Suggestions: ${m.suggestions.join(", ") || "No close matches"}\n`
      );
    });
  }
} catch (err) {
  console.error("Error:", err.message);
  process.exit(1);
}
