# Big Tech DSA

2,010 data structures and algorithms problems from eight sources, deduplicated and grouped into 15 categories and 278 sub-patterns for practice and interviewing.

## Features
- **Must Solve** filter: 300 problems to practise first. They are mostly Medium and Hard, focus on Dynamic Programming and Graphs, and leave out Bit Manipulation and Math.
- Filter by category, sub-pattern, difficulty and source.
- Search by problem name or pattern name.
- "Also" tags show other common ways to solve a problem.
- Links to the problem on LeetCode, where one exists, and to each source list.

## Sources

| Source | URL |
|---|---|
| NeetCode | https://neetcode.io/practice/practice/allNC |
| Thita | https://thita.ai/dsa-patterns-sheet |
| AlgoMaster | https://algomaster.io/practice/dsa-patterns |
| AlgoExpert | https://www.algoexpert.io/questions |
| Educative: Grokking Coding Interview | https://www.educative.io/courses/grokking-coding-interview |
| Educative: Grokking Dynamic Programming | https://www.educative.io/courses/grokking-dynamic-programming-interview |
| Striver A2Z (takeUforward) | https://takeuforward.org/dsa/strivers-a2z-sheet-learn-dsa-a-to-z |
| Layrs | https://layrs.ai |
| Parikh Jain (12 free lists) | Links are in `data/sources/index.json` |

The NeetCode (without its JavaScript section), Thita and Parikh Jain lists were last updated in December 2026.

## Project structure

```text
├── data/
│   ├── problems.json     # Master problem list: edit this one
│   ├── taxonomy.json     # Approved sub-patterns and how to recognise them
│   └── sources/          # index.json (source details) and the original source lists
├── scripts/
│   └── build-data.js     # Validates the data and updates the app's copies
└── web/                  # React app
```

## Run the app

Requires Node.js 20.19+ or 22.12+.

```sh
cd web
npm install
npm run dev
```

Then open http://localhost:5173.

## Change the data

1. Edit `data/problems.json` (and `data/taxonomy.json` if you add or rename a sub-pattern).
2. From the project root, run `npm run build:data`.

## Disclaimer
This project is an aggregation of DSA problems that are freely available online. It does not contain paywalled or premium content, nor is it an act of piracy or theft. All rights and original materials belong to their respective platforms.
