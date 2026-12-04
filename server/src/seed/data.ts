/*
 * Data for the ANANSE Team Hub (DCIT 313, 2026/2027).
 *
 * Sources: the ANANSE problem pitch (team, student IDs, roles), the team roadmap and build guide
 * (28 Nov 2026: owners, deliverables, report sections, rules), the DCIT 313 project handbook
 * (milestones M3 17 Dec, M4 8 Jan, final package and viva 14–15 Jan) and docs/HANDBOOK_CHECKLIST.md
 * in the ANANSE repo (what is still open).
 *
 * The code, model and results already exist in the repo (model-v1.0 is frozen, the test set has
 * been used once). So each member's checklist is about OWNING their roadmap part: running and
 * checking it themselves, doing the roadmap items still open (spot-check, field check, guidance
 * check, slides, demo video), writing their report sections in their own words, and being able to
 * defend it alone in the viva. Nobody retrains the model or re-tunes anything on the test set.
 *
 * Every member does both code work and writing (the seed refuses a checklist without both).
 */

export interface StudyItem { t: string; m: string; u: string; why?: string; search?: boolean }
/**
 * A checklist task: [milestone 1–6, text, flag].
 * Flag: "c" code (files in the repo), "d" writing (docs, report, slides), "b" both, "-" neither.
 * A trailing "!" means it leaves no trace in a PR (a Kaggle run, a check, an upload), so it is ticked by hand.
 */
export type Flag = "c" | "d" | "b" | "-" | "c!" | "d!" | "b!";
export type Check = [number, string, Flag];
export interface MemberData {
  id: string; name: string; init: string; sid: string; role: string; lead?: boolean; github?: string;
  feature: string; models: string[]; branches: string[]; tasks: string[];
  study: StudyItem[]; checks: Check[];
}

const S = (q: string) => "https://www.youtube.com/results?search_query=" + encodeURIComponent(q);
export const V: Record<string, StudyItem> = {
  git:{t:"Git and GitHub for Beginners – Crash Course",m:"freeCodeCamp · 1 h 8 min",u:"https://www.youtube.com/watch?v=RGOj5yH7evk"},
};
/**
 * Fixed videos for study topics (checked to exist, be embeddable and have this length).
 * Every other topic is a YouTube search: the owner picks one real video in the hub, and the hub
 * checks with YouTube that it exists and can play.
 */
const FIXED: Record<string, Omit<StudyItem, "why">> = {
  "Reviewing and merging a pull request on GitHub": {t:"How to Review a Pull Request in GitHub the RIGHT Way",m:"CoderDave · 4 min",u:"https://www.youtube.com/watch?v=lSnbOtw4izI"},
};
const s = (t: string, q: string, why: string): StudyItem => FIXED[t] ? { ...FIXED[t], why } : ({t,m:why,u:S(q),search:true});
const v = (k: string, why: string): StudyItem => Object.assign({},V[k],{why});

/* Tasks everyone has. The same text gives the same step-by-step guide (guides.ts). */
export const T = {
  gitlink: "Link your Git email to your GitHub account",
  clone: "Clone the repo, run the tests and open the app on your laptop",
  prCode: "Open your code PR",
  prDocs: "Open your writing PR",
  review: "Review and merge a teammate's PR",
  row: "Write your own row in the contribution log (doc 07), and log any AI help you used",
  readReport: "Read the whole report draft and send your corrections",
  demo: "Record your part of the demo video",
  mock: "Do a mock viva with a teammate",
  viva: "Defend your part at the viva",
} as const;

const REVIEWVID = s("Reviewing and merging a pull request on GitHub","how to review and merge a pull request on github","Every PR is reviewed before it's merged");
const GITVID = v("git","Branches, commits, pull requests");

export const M: MemberData[] = [
 {id:"joseph",name:"Joseph Amuasi",init:"JA",sid:"22398083",github:"josephamuasi001",role:"Team Lead · Agent & integration",lead:true,
  feature:"The agent loop (decision rules + case logger), integration, the milestone submissions and the final report",
  models:["ananse/agent.py","ananse/logger.py","docs/01_Final_Report.md"],branches:["code/<task>-joseph","docs/<task>-joseph"],
  tasks:["Keeps the schedule, the GitHub repo and the weekly check-in (Sunday evening)","Owns the decision function choose_action() and the case logger","Runs notebook 06 so the frozen baseline is compared on the same test cases","Hands in M3 (17 Dec) and M4 (8 Jan)","Leads the final report and builds the submission package","Makes sure every member can explain their own part"],
  study:[GITVID,s("Intelligent agents and PEAS","intelligent agents PEAS artificial intelligence explained","Describe ANANSE as an agent in the viva"),s("Precision, recall and F1 explained","precision recall f1 score explained","Read the results tables"),s("Writing a research report","how to write a research report results discussion","The final report"),REVIEWVID],
  checks:[[1,T.gitlink,"b"],[1,"Add every teammate as a collaborator on the ANANSE repo","-"],[1,"Confirm the team ID (G##) and the submission dates with the lecturer","-"],[1,"Post the team rules and the Sunday check-in time on the hub","-"],
    [2,"Put team ID, names and student IDs in docs/M3_Baseline_and_Test_Set.md","d"],[2,"Hand in M3: baseline and test set (17 Dec)","d!"],[2,"Explain choose_action() and the logger to the team in a meeting","-"],
    [3,"Run notebook 06 on Kaggle and add its results (frozen baseline on the test set)","c"],[3,"Rebuild the evaluation tables with notebook 06's numbers","c"],[3,T.prCode,"c"],
    [4,"Update docs/M4_Prototype_and_Revision.md with the final numbers and names","d"],[4,"Hand in M4: prototype and revision (8 Jan)","d!"],[4,T.review,"b"],
    [5,"Rewrite report §1 (problem) and §3.1–3.2 (agent design) in your own words","d"],[5,"Rewrite report §6 (conclusion: the answer to the research question) in your own words","d"],[5,"Put names, IDs and the team ID on every document","d"],[5,T.prDocs,"d"],[5,T.row,"d"],[5,T.demo,"-"],
    [6,"Build the submission files with python docs/build_submission.py","c!"],[6,"Submit all eight files (01–08) before the deadline","-"],[6,"Practise viva Option A (the decision rules) and result 1 (precision 0.898) out loud","-"],[6,T.mock,"-"],[6,T.viva,"-"]]},
 {id:"roland",name:"Roland Yeboah Tenkorang",init:"RY",sid:"22307097",github:"Rolie-CODE",role:"ML & Backend Lead · Model",
  feature:"The perception model: MobileNetV2 baseline, fine-tuning, temperature calibration, the REFER threshold and the TFLite export",
  models:["notebooks 02–04","ananse/model.py","ananse/calibration.py","models/threshold.json"],branches:["code/<task>-roland","docs/<task>-roland"],
  tasks:["Owns notebooks 02 (baseline), 03 (fine-tuning) and 04 (calibration and threshold)","Re-runs them on his own Kaggle account and checks the numbers come out again","Explains temperature scaling and the threshold rule without help","Writes the model sections of the report (§3.4–3.5, §5.1)","Never retrains the frozen model-v1.0 or tunes anything on the test set"],
  study:[GITVID,s("Transfer learning with MobileNetV2 in Keras","transfer learning mobilenetv2 keras tutorial","The baseline: frozen base + new head"),s("Fine-tuning a pretrained CNN","fine tuning pretrained cnn keras unfreeze layers","Notebook 03"),s("Model calibration and temperature scaling","temperature scaling neural network calibration explained","Notebook 04 and T = 1.1859"),s("Converting a Keras model to TensorFlow Lite","convert keras model to tensorflow lite tutorial","models/ananse_v1.tflite"),REVIEWVID],
  checks:[[1,T.gitlink,"b"],[1,T.clone,"c!"],[1,"Read notebooks 02–04 and models/README.md, and list what you don't understand","-"],
    [2,"Re-run notebook 02 (baseline) on your own Kaggle account and record the validation macro-F1","c!"],[2,"Write the baseline results in M3 §3 in your own words","d"],[2,"Explain the baseline to the team: frozen MobileNetV2 + a new 12-class head","-"],
    [3,"Re-run notebooks 03–04 and check you get T ≈ 1.19 and threshold 0.50 again","c!"],[3,"Add a reproduction note to models/README.md: your run, date and numbers","c"],[3,"Time 100 TFLite predictions on your laptop and note the mean","c!"],[3,T.prCode,"c"],
    [4,"Write the model problems in M4 §6 (unresolved problems) in your own words","d"],[4,T.review,"b"],
    [5,"Rewrite report §3.4–3.5 and §5.1 (model, calibration, threshold) in your own words","d"],[5,T.prDocs,"d"],[5,T.readReport,"d!"],[5,T.row,"d"],[5,T.demo,"-"],
    [6,"Practise viva Options C (calibration) and E (training) out loud","-"],[6,T.mock,"-"],[6,T.viva,"-"]]},
 {id:"gladys",name:"Gladys Anobea Antwi",init:"GA",sid:"22376230",github:"anobea",role:"Data & Research Lead · Data & guidance",
  feature:"The data (CCMT raw images, duplicates, the 70/15/15 split), the guidance cards and their sources, and the literature",
  models:["notebooks/01_data_prep.ipynb","data/","guidance.json","docs/04_Data_Datasheet.md"],branches:["code/<task>-gladys","docs/<task>-gladys"],
  tasks:["Owns the data pipeline (notebook 01) and the datasheet (doc 04)","Spot-checks 20 images per class and records mislabelled ones","Checks every guidance card against its published source","Takes the field-check photos with Sadiq","Writes related work, the dataset, error analysis and ethics sections"],
  study:[GITVID,s("Data leakage in machine learning","data leakage machine learning train test split explained","Why duplicates are removed before splitting"),s("Perceptual hashing for duplicate images","perceptual hash duplicate image detection python","pHash in notebook 01"),s("Writing a literature review","how to write a literature review for a research project","Report §2"),s("Datasheets for datasets","datasheets for datasets explained","Doc 04"),REVIEWVID],
  checks:[[1,T.gitlink,"b"],[1,T.clone,"c!"],[1,"Read notebook 01, data/DATA_NOTES.md and the datasheet (doc 04)","-"],
    [2,"Check data/LICENCE.txt against the CCMT page on Mendeley Data","-"],[2,"Check data/splits.csv yourself: no image in two splits, and the class counts match","c!"],[2,"Spot-check 20 random images per class on Kaggle (240 in all)","-"],[2,"Record the mislabelled images in the datasheet (don't change the frozen split)","d"],
    [3,"Open every source link in guidance.json and confirm each card matches its source","-"],[3,"Record the guidance check: date, what you checked and any fixes","d"],[3,"Take 30–50 field-check photos of cassava and maize leaves with Sadiq","-"],[3,T.prDocs,"d"],
    [4,"Check the report's 12 references open and match their DOI or publisher page","-"],[4,T.review,"b"],
    [5,"Rewrite report §2 (related work) and §3.3 (dataset) in your own words","d"],[5,"Rewrite report §5.4 (error analysis) and the ethics and limitations in §6 in your own words","d"],[5,T.readReport,"d!"],[5,T.row,"d"],[5,T.demo,"-"],
    [6,"Practise viva Option D (the data pipeline) and failure T0410 out loud","-"],[6,T.mock,"-"],[6,T.viva,"-"]]},
 {id:"wendy",name:"Wendy Afi Adeti",init:"WA",sid:"22392509",github:"Afi-1",role:"UI/UX & Frontend · App & demo",
  feature:"The Gradio app and result cards, the live link on Render, the screenshots, the slides and the demo video",
  models:["app.py","ananse/cards.py","docs/06_Demo_Script.md"],branches:["code/<task>-wendy","docs/<task>-wendy"],
  tasks:["Owns app.py and the three result cards: DIAGNOSE, RETAKE and REFER","Tests the live app on phones over mobile data","Makes one real improvement to the interface (text or layout only)","Makes the slides and records and edits the 5–8 minute demo video","Writes the interface part of the report"],
  study:[GITVID,s("Gradio for beginners","gradio tutorial for beginners python","How app.py builds the page"),s("Screen recording and editing a demo video","how to record and edit a screen recording demo video clipchamp","The 5–8 minute demo"),s("Designing clear presentation slides","presentation slide design tips for students","About 10 slides"),REVIEWVID],
  checks:[[1,T.gitlink,"b"],[1,T.clone,"c!"],[1,"Read app.py and ananse/cards.py, then try all three actions in the app","-"],
    [2,"Test the live app on two phones over mobile data and note any problems","-"],[2,"Draw the three screens as they are now (input, diagnosis, retake or refer)","d!"],
    [3,"Make one real improvement to the interface (wording or layout, never the rules or numbers)","c"],[3,"Take clean screenshots of all three cards for the report","d"],[3,T.prCode,"c"],
    [4,"Write M4 §4 (safety and abstention demonstration) in your own words","d"],[4,T.review,"b"],
    [5,"Make the slides (about 10)","d"],[5,"Record and edit the 5–8 minute demo video with docs/06_Demo_Script.md","-"],[5,"Rewrite report §4 (implementation: the interface) in your own words","d"],[5,T.prDocs,"d"],[5,T.row,"d"],
    [6,"Upload the demo video (06_Demonstration.mp4) and the slides","-"],[6,"Practise explaining how a photo becomes a card (app.py → agent → cards) out loud","-"],[6,T.mock,"-"],[6,T.viva,"-"]]},
 {id:"sadiq",name:"Sadiq Moro Ayariga",init:"SM",sid:"22273207",github:"DIQ7",role:"Testing · Quality gate & evaluation",
  feature:"The photo-quality gate, the automated tests, the evaluation tables and the field check",
  models:["ananse/quality.py","tests/","evaluation/"],branches:["code/<task>-sadiq","docs/<task>-sadiq"],
  tasks:["Owns quality.py (blur and brightness) and the pytest tests","Adds a test of his own and reviews every PR before it's merged","Runs the field check on the team's own photos","Re-runs the evaluation tables and checks nothing changed","Writes the evaluation sections of the report"],
  study:[GITVID,s("pytest for beginners","pytest tutorial for beginners python","How the 32 tests work"),s("Blur detection with OpenCV (Laplacian variance)","opencv blur detection laplacian variance python","quality.py"),s("The confusion matrix explained","confusion matrix explained precision recall","Reading the evaluation"),REVIEWVID],
  checks:[[1,T.gitlink,"b"],[1,"Send Joseph your GitHub username so the hub can credit your work","-"],[1,T.clone,"c!"],[1,"Read every test in tests/ and what it checks","-"],
    [2,"Write one new test of your own (e.g. a photo exactly at blur_min)","c"],[2,T.prCode,"c"],[2,"Hand-check 50 good and 50 degraded photos against the quality gate","c!"],
    [3,"Run the field check with python evaluation/field_check.py","c!"],[3,"Commit the field-check table (never the photos)","c"],[3,"Re-run python evaluation/make_tables.py and confirm the tables don't change","c!"],
    [4,"Review every PR before it's merged (roadmap rule)","-"],[4,T.review,"b"],[4,"Write report §5.6 (field check) in your own words","d"],
    [5,"Rewrite report §5.2–5.3 (evaluation) and §5.7 (threats to validity) in your own words","d"],[5,T.prDocs,"d"],[5,T.readReport,"d!"],[5,T.row,"d"],[5,T.demo,"-"],
    [6,"Practise viva Option B (the quality gate) and failure T1144 out loud","-"],[6,T.mock,"-"],[6,T.viva,"-"]]},
];

/** The six milestones (phases). A task's `week` is its milestone number. */
export const PH = ["Set up & own your part","M3: baseline & test set","Check & field-test","M4: prototype & revision","Report, slides & video","Submit & viva"];
/** When each milestone is due (shown as "by …"). M3, M4 and the final dates come from the handbook. */
export const DUE = ["Sun 13 Dec","Thu 17 Dec","Sun 3 Jan","Fri 8 Jan","Tue 12 Jan","14–15 Jan"];
export const MILES: [string, string][] = [
  ["Everyone owns a part","Repo access, Git linked, the project runs on every laptop, everyone has read their part"],
  ["M3 handed in","Baseline re-run and understood, data checked, M3 document handed in by 17 Dec"],
  ["Checked & field-tested","Notebooks reproduced, guidance checked against sources, field check done, notebook 06 results in"],
  ["M4 handed in","Interface improved, PRs reviewed and merged, M4 document handed in by 8 Jan"],
  ["Report, slides & video ready","Every section rewritten by its owner, contribution rows written, slides made, demo recorded"],
  ["Submitted & defended","All eight files submitted, and everyone defends their own part at the viva"],
];
export const REQS: [string, string][] = [
  ["problem","Approved Ghana-relevant problem and use-case (M1 pitch)"],
  ["loop","Visible agent loop: input → decision → action → log"],
  ["proto","Working Python prototype, documented input and output, automated tests"],
  ["eval","Baseline, held-out test set, quantitative comparison and error analysis"],
  ["nb06","Frozen baseline compared on the same test cases (notebook 06)"],
  ["ethics","Data provenance and permission, safeguards, AI-use disclosure"],
  ["rq","Short related-work review and one precise research question"],
  ["guid","Every guidance card checked against its source; no pesticide names or doses"],
  ["field","Field check on 30–50 of the team's own leaf photos"],
  ["live","Live demo link works on the day (wake it a minute early)"],
  ["d01","01 Final report: 10–14 pages, names and IDs filled in"],
  ["d02","02 Source code and 03 experiment artefacts"],
  ["d04","04 Data datasheet and 05 system card (with the team contact)"],
  ["d06","06 Demo video, 5–8 minutes: a normal, an edge and a failure case"],
  ["d07","07 Contribution and AI-use log: every member wrote their own row"],
  ["d08","08 Research summary"],
  ["viva","Every member can explain their part, walk through one piece of code and interpret one failure"],
];
/** The parts of ANANSE and who owns each (Requirements page). [part, what it does, owner] */
export const MODELS: [string, string, string][] = [
  ["notebook 01 + data/","Raw CCMT images, duplicate removal, the 70/15/15 split","gladys"],
  ["guidance.json","12 guidance cards, each summarising a cited source","gladys"],
  ["notebooks 02–04","Baseline, fine-tuning, calibration and the REFER threshold","roland"],
  ["ananse/model.py + calibration.py","TFLite model, temperature, crop mask","roland"],
  ["ananse/quality.py","Blur and brightness gate → RETAKE","sadiq"],
  ["ananse/agent.py + logger.py","Decision rules → DIAGNOSE / RETAKE / REFER, and the case log","joseph"],
  ["app.py + ananse/cards.py","The Gradio app and the result cards","wendy"],
  ["tests/ + evaluation/","32 tests, evaluation tables, field check","sadiq"],
];
/** Git targets per member. be = code commits, fe = writing commits (only docs/, *.md or slides changed). */
export const GT = {fe:2, be:2, total:5, pro:2, prr:1};

export const CURRENT_WEEK = 0;

/** The ANANSE repo the hub reads (owner/name). */
export const GITHUB_REPOS = ["josephamuasi001/Ananse-----"];

/** Tasks GitHub works out by itself, without a code in a PR. */
export const AUTO_TASKS = {
  link: T.gitlink,
  prCode: T.prCode,
  prDocs: T.prDocs,
  review: T.review,
} as const;

/** Side and kind of every task, from its flag. Same text always has the same flag. */
export type Side = "be" | "fe" | "both" | "";
const FLAGS = new Map<string, Flag>(M.flatMap(m => m.checks.map(c => [c[1], c[2]] as const)));
export function sideOf(text: string): Side {
  const f = FLAGS.get(text) ?? "-";
  return f[0] === "c" ? "be" : f[0] === "d" ? "fe" : f[0] === "b" ? "both" : "";
}
export function kindOf(text: string): "code" | "auto" | "other" {
  if ((Object.values(AUTO_TASKS) as string[]).includes(text)) return "auto";
  const f = FLAGS.get(text) ?? "-";
  return f === "-" || f.endsWith("!") ? "other" : "code";
}

/**
 * Events loaded by the seed: the handbook deadlines. Members add meetings on the Meetings page.
 * Ghana is on GMT, so 23:59 in Accra is "23:59Z".
 */
export const EVENTS: { title: string; details: string; startsAt: string; durationMinutes: number; kind: "meeting" | "deadline" | "other"; online: boolean; room: string }[] = [
  { title: "M3 due: baseline and test set", details: "docs/M3_Baseline_and_Test_Set.md with names and IDs. Joseph hands it in.", startsAt: "2026-12-17T23:59:00Z", durationMinutes: 1, kind: "deadline", online: false, room: "" },
  { title: "M4 due: prototype and revision", details: "docs/M4_Prototype_and_Revision.md with the final numbers. Joseph hands it in.", startsAt: "2027-01-08T23:59:00Z", durationMinutes: 1, kind: "deadline", online: false, room: "" },
  { title: "Final package, demo and viva", details: "All eight files (01–08). Every member defends their own part (14–15 Jan).", startsAt: "2027-01-14T08:00:00Z", durationMinutes: 600, kind: "deadline", online: false, room: "" },
];
