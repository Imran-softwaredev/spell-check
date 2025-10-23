# Spell Checker (Node.js CLI App)

## Description

This project is a **Spell Checker** built using **Node.js**.  
The goal was to create a simple command-line tool that can check a text file for spelling mistakes using a dictionary file.

The program:

- Reads a list of valid English words from `dictionary.txt`
- Reads any text file you want to check (e.g., `sample.txt`)
- Finds **incorrectly spelled words**
- Shows **context** around each misspelled word
- Suggests **possible corrections**
- Handles **proper nouns** (like names or places) intelligently
- Works across all major operating systems with **no external dependencies**

It’s a complete self-contained spell-checking solution that runs right from your terminal.

## What We Did

1. **Read and parsed a dictionary file** — Each line in `dictionary.txt` is treated as one valid English word.
2. **Cleaned and split the input text** — Removed punctuation and normalized all words to lowercase.
3. **Checked every word** — Compared each word in the input file to the dictionary list.
4. **Used Levenshtein distance** — Calculated word similarity to suggest the closest matches.
5. **Displayed helpful output** — Printed all misspelled words, their context, and up to five suggestions.
6. **Handled capitalization** — Proper nouns (like “London”, “John”) are ignored if their lowercase version exists in the dictionary.

## How to Run

Make sure you have **Node.js V16 or any Newer Version** installed.  
Then open your terminal inside the project folder and run:

```bash
node spellchecker.js dictionary.txt file-to-check.txt
```

## How to Test

I created a file named **file-to-check.txt** in the directory and added some incorrect words to test my program. You can add more words to test it.
