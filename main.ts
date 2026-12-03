import { mkdirSync, writeFileSync } from "node:fs";

// One Sentence, One Unpopular Truth — make.fun
// Final line picked from a 12-candidate local rubric shortlist
// (honesty 30 / recognisability 25 / well-said 25 / sting 20).
// v1 (91/100): "Everyone says they want honesty until honesty
// costs them something."
// v2 FINAL (92/100): tighter — "wants the truth" beats "says they
// want honesty", and repeating "the truth" echoes the contest theme
// and sticks in memory. 63 chars, one sentence, no padding.
const LINE = "Everyone wants the truth until the truth costs them something.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
