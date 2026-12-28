# AGENT.md

Guide for agents working on Big Tech DSA. See `README.md` for the project overview and source URLs.

## Data
- `data/problems.json` is the only master copy. Its shape is category → sub-pattern → list of problems.
- `web/public/problems.json` and `web/src/generated/sources.json` are generated. Never edit them; run `npm run build:data`.
- `data/sources/` holds the original lists for reference. They were imported once, and nothing rebuilds `problems.json` from them.
- `data/sources/index.json` defines source names, URLs, badges and colours for the whole project.

```json
{
  "name": "Paint House III",
  "leetcodeUrl": "https://leetcode.com/problems/paint-house-iii/",
  "leetcodeId": "1473",
  "sources": ["https://layrs.ai"],
  "difficulty": "Hard",
  "mustSolve": true,
  "alternatePatterns": ["Partition into Exactly K Parts"]
}
```

## Categorization rules
- Each problem appears once, under the main technique an interviewer would test.
- Name a sub-pattern after a technique. Don't use "General", "Advanced", "Other" or a source's chapter title.
- Review a sub-pattern with more than about 15 problems for a further split.
- `alternatePatterns` holds other common solutions: a sub-pattern name from the same category, a category name, or `Category: Sub-pattern` for another category.
- Every category's sub-patterns must match `taxonomy.json` exactly.
- Leave `leetcodeUrl` empty if the problem isn't on LeetCode. Don't guess a link. Use `otherUrl` for a page elsewhere.

## Must Solve list
- `mustSolve: true` marks the 300 problems to practise first: mostly Medium and Hard, focused on Dynamic Programming and Graphs, with no Bit Manipulation or Math.
- New problems don't get it by default. If you add one, remove another so the list stays at 300.
- Skip problems that only repeat a pick's technique.
- Every pick must be free to open. If LeetCode needs Premium, put a free version in `otherUrl`.

## Checks
- Data: `npm run check` from the project root.
- App: `npm run build` and `npm run lint` from `web/`.
- UI changes should keep the terracotta theme defined in `web/src/index.css`.
