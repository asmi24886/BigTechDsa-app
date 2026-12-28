const fs = require('fs');
const path = require('path');

const ROOT = path.join(__dirname, '..');
const read = file => fs.readFileSync(path.join(ROOT, file), 'utf8').replace(/\r\n/g, '\n');

// The app's copies are generated so that `web/` can be deployed on its own.
const OUTPUTS = {
  'data/problems.json': 'web/public/problems.json',
  'data/sources/index.json': 'web/src/generated/sources.json',
};

const DIFFICULTIES = ['Easy', 'Medium', 'Hard'];

function validate() {
  const errors = [];
  const problems = JSON.parse(read('data/problems.json'));
  const taxonomy = JSON.parse(read('data/taxonomy.json'));
  const sources = JSON.parse(read('data/sources/index.json'));

  const lists = sources.flatMap(source => source.lists);
  const sourceUrls = new Set(lists.map(list => list.url));
  for (const { file } of lists) {
    if (!fs.existsSync(path.join(ROOT, 'data/sources', file))) errors.push(`Missing source file: ${file}`);
  }

  const seen = new Map();
  let total = 0;
  let mustSolve = 0;
  for (const [category, subPatterns] of Object.entries(problems)) {
    const defined = (taxonomy[category] ?? []).map(pattern => pattern.name);
    for (const name of Object.keys(subPatterns)) {
      if (!defined.includes(name)) errors.push(`${category}: "${name}" is not in taxonomy.json`);
    }
    for (const name of defined) {
      if (!subPatterns[name]?.length) errors.push(`${category}: "${name}" has no problems`);
    }

    for (const [subPattern, list] of Object.entries(subPatterns)) {
      for (const problem of list) {
        total++;
        if (problem.mustSolve) mustSolve++;
        const where = `${category} > ${subPattern} > ${problem.name}`;
        const url = problem.leetcodeUrl;

        if (!problem.name) errors.push(`${where}: missing name`);
        if (!DIFFICULTIES.includes(problem.difficulty)) errors.push(`${where}: bad difficulty "${problem.difficulty}"`);
        if (![undefined, true].includes(problem.mustSolve)) errors.push(`${where}: mustSolve must be true or left out`);
        if (url && !/^https:\/\/leetcode\.com\/problems\/[a-z0-9-]+\/?$/.test(url)) errors.push(`${where}: bad LeetCode URL "${url}"`);
        if (problem.otherUrl && !problem.otherUrl.startsWith('https://')) errors.push(`${where}: bad other URL "${problem.otherUrl}"`);
        if (!problem.sources?.length) errors.push(`${where}: no sources`);
        for (const source of problem.sources ?? []) {
          if (!sourceUrls.has(source)) errors.push(`${where}: unknown source "${source}"`);
        }

        for (const pattern of problem.alternatePatterns ?? []) {
          const split = pattern.indexOf(': ');
          const prefix = split === -1 ? pattern : pattern.slice(0, split);
          const known = problems[prefix]
            ? split === -1 || taxonomy[prefix]?.some(p => p.name === pattern.slice(split + 2))
            : defined.includes(pattern);
          if (!known) errors.push(`${where}: unknown alternate pattern "${pattern}"`);
          if (pattern === subPattern) errors.push(`${where}: alternate pattern repeats the main one`);
        }

        const key = url ? url.replace(/\/$/, '') : problem.name.toLowerCase();
        if (seen.has(key)) errors.push(`${where}: duplicate of ${seen.get(key)}`);
        seen.set(key, where);
      }
    }
  }
  return { errors, total, mustSolve };
}

const checkOnly = process.argv.includes('--check');
const { errors, total, mustSolve } = validate();

for (const [from, to] of Object.entries(OUTPUTS)) {
  if (checkOnly) {
    if (!fs.existsSync(path.join(ROOT, to)) || read(from) !== read(to)) errors.push(`${to} is out of date; run "npm run build:data"`);
  } else if (!errors.length) {
    fs.mkdirSync(path.dirname(path.join(ROOT, to)), { recursive: true });
    fs.writeFileSync(path.join(ROOT, to), read(from));
  }
}

if (errors.length) {
  console.error(errors.join('\n'));
  console.error(`\n${errors.length} problem(s) found.`);
  process.exit(1);
}
console.log(`${total} problems OK (${mustSolve} Must Solve)${checkOnly ? '' : '; app data updated'}.`);
