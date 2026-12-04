/*
 * Data for the ANANSE Team Hub (DCIT 313, 2026/2027).
 *
 * The team builds ANANSE FROM SCRATCH in the team repo DCIT313-AI-ANANSE/ananse, each member
 * building the part the roadmap gives them. Sources:
 *  - the ANANSE problem pitch (team, student IDs, roles, research question, targets);
 *  - the ANANSE Project Roadmap & Build Guide (28 Nov 2026): the 25 board tasks, their owners and
 *    "done when" checks, the build phases, report sections and writers, and the team rules;
 *  - the DCIT 313 handbook: M3 (baseline and test set) 17 Dec, M4 (prototype and revision) 8 Jan,
 *    final package, demo and viva 14–15 Jan.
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
 * The set video for each study topic (checked to exist, be embeddable and have this length).
 * A topic missing from this list falls back to a YouTube search: the owner picks one real video
 * in the hub, and the hub checks with YouTube that it exists and can play.
 */
const FIXED: Record<string, Omit<StudyItem, "why">> = {
  "Reviewing and merging a pull request on GitHub": {t:"How to Review a Pull Request in GitHub the RIGHT Way",m:"CoderDave · 4 min",u:"https://www.youtube.com/watch?v=lSnbOtw4izI"},
  "Python classes and dataclasses": {t:"Python dataclasses will save you HOURS, also featuring attrs",m:"mCoding · 9 min",u:"https://www.youtube.com/watch?v=vBH6GRJ1REM"},
  "Intelligent agents and PEAS": {t:"Agent | PEAS in Artificial Intelligence | Task Environment in AI",m:"Prof. Pradnya Mhatre · 5 min",u:"https://www.youtube.com/watch?v=jUC8JxmRnQw"},
  "Writing CSV files in Python": {t:"Python Tutorial: CSV Module – How to Read, Parse, and Write CSV Files",m:"Corey Schafer · 16 min",u:"https://www.youtube.com/watch?v=q5uM4VKywbA"},
  "Writing a research report": {t:"How to Write Your Results and Discussion Section for a research article",m:"Science Grad School Coach · 9 min",u:"https://www.youtube.com/watch?v=eGfwE4ZuxmQ"},
  "Transfer learning with MobileNetV2 in Keras": {t:"Transfer Learning | Deep Learning Tutorial 27 (Tensorflow, Keras & Python)",m:"codebasics · 26 min",u:"https://www.youtube.com/watch?v=LsdxvjLWkIY"},
  "Fine-tuning a pretrained CNN": {t:"Build a Fine-Tuned Neural Network with TensorFlow's Keras API",m:"deeplizard · 12 min",u:"https://www.youtube.com/watch?v=3ou0KYtDlOI"},
  "Model calibration and temperature scaling": {t:"Probability Calibration : Data Science Concepts",m:"ritvikmath · 10 min",u:"https://www.youtube.com/watch?v=AunotauS5yI"},
  "Converting a Keras model to TensorFlow Lite": {t:"How to convert your ML model to TensorFlow Lite (TensorFlow Tip of the Week)",m:"TensorFlow · 3 min",u:"https://www.youtube.com/watch?v=MZx1fhbL2q4"},
  "pandas for beginners": {t:"Learn Pandas in 30 Minutes – Python Pandas Tutorial",m:"Tech With Tim · 31 min",u:"https://www.youtube.com/watch?v=EXIgjIBu4EU"},
  "Data leakage and train/test splits": {t:"What is Data Leakage In Machine Learning?",m:"Krish Naik · 11 min",u:"https://www.youtube.com/watch?v=n9jz7G68pVg"},
  "Perceptual hashing for duplicate images": {t:"Perceptual Hashing To Compare Images Explained",m:"Cryptography for Everybody · 17 min",u:"https://www.youtube.com/watch?v=IJ-QjDCaz-o"},
  "Writing a literature review": {t:"How To Write A Literature Review From Start To Finish (Full Tutorial)",m:"Academic English Now · 12 min",u:"https://www.youtube.com/watch?v=bhXA0emLH-k"},
  "Gradio for beginners": {t:"Gradio Crash Course – Fastest way to build & share Machine Learning apps",m:"AssemblyAI · 14 min",u:"https://www.youtube.com/watch?v=eE7CamOE-PA"},
  "Deploying a Python web app on Render": {t:"Deploy Your Python API to Render Cloud in 5 Mins | Free & Easy!",m:"pixegami · 12 min",u:"https://www.youtube.com/watch?v=tLd5GsixfU4"},
  "Screen recording and editing a demo video": {t:"How to Record Your Computer Screen and Make AMAZING Videos with Microsoft's Clipchamp",m:"Teacher's Tech · 11 min",u:"https://www.youtube.com/watch?v=22ZUGZ5tbmA"},
  "Designing clear presentation slides": {t:"The Do's and Don'ts of Effective Presentation Slides",m:"Carl Kwan · 4 min",u:"https://www.youtube.com/watch?v=tEF2vNP3S9A"},
  "pytest for beginners": {t:"Please Learn How To Write Tests in Python… • Pytest Tutorial",m:"Tech With Tim · 33 min",u:"https://www.youtube.com/watch?v=EgpLj86ZHFQ"},
  "Blur detection with OpenCV (Laplacian variance)": {t:"Detect when an image is Blurry – Opencv with Python",m:"Pysource · 12 min",u:"https://www.youtube.com/watch?v=5YP7OoMhXbM"},
  "Running a TensorFlow Lite model in Python": {t:"TensorFlow Lite for Edge Devices – Tutorial",m:"freeCodeCamp · 59 min",u:"https://www.youtube.com/watch?v=OJnaBhCixng"},
  "Precision, recall, F1 and the confusion matrix": {t:"Precision, Recall, F1 score, True Positive | Deep Learning Tutorial 19",m:"codebasics · 12 min",u:"https://www.youtube.com/watch?v=2osIZ-dSPGE"},
};
const s = (t: string, q: string, why: string): StudyItem => FIXED[t] ? { ...FIXED[t], why } : ({t,m:why,u:S(q),search:true});
const v = (k: string, why: string): StudyItem => Object.assign({},V[k],{why});

/* Tasks everyone has. The same text gives the same step-by-step guide (guides.ts). */
export const T = {
  gitlink: "Link your Git email to your GitHub account",
  clone: "Accept the repo invite, clone it and set up Python and Kaggle",
  prCode: "Open your first code PR",
  prDocs: "Open your writing PR",
  review: "Review and merge a teammate's PR",
  review2: "Review and merge a second teammate's PR",
  row: "Write your own row in the contribution log, and log any AI help you used",
  readReport: "Read the whole report draft and send your corrections",
  demo: "Record your part of the demo video",
  mock: "Do a mock viva with a teammate",
  viva: "Defend your part at the viva",
} as const;

const REVIEWVID = s("Reviewing and merging a pull request on GitHub","how to review and merge a pull request on github","Sadiq reviews every PR; everyone merges 2");
const GITVID = v("git","Branches, commits, pull requests");

export const M: MemberData[] = [
 {id:"joseph",name:"Joseph Amuasi",init:"JA",sid:"22398083",github:"josephamuasi001",role:"Team Lead · Agent, integration & app UI",lead:true,
  feature:"The repo, config.json, the decision function decide() with the crop mask, the case logger, the Gradio app screens and the three result cards, integration, M3/M4 and the final report",
  models:["config.json","ananse/agent.py","ananse/logger.py","app.py","ananse/cards.py","docs/report"],branches:["agent-logic","case-logger","app-skeleton","result-cards"],
  tasks:["Sets up the repo, its folder structure and the weekly Sunday check-in","Writes config.json: every cut-off, the threshold and the class names","Builds decide(): RETAKE, DIAGNOSE or REFER, with the crop mask","Builds the case logger (one row per case, no personal data)","Wireframes the three screens and builds the Gradio app and its three result cards","Wires Wendy's pipeline into the app with her","Hands in M3 and M4, leads the report and submits"],
  study:[GITVID,s("Python classes and dataclasses","python dataclasses tutorial for beginners","The Action returned by decide()"),s("Intelligent agents and PEAS","intelligent agents PEAS artificial intelligence explained","Report §3: agent design"),s("Writing CSV files in Python","python csv module write rows tutorial","The case logger"),s("Writing a research report","how to write a research report results discussion","Leading the report"),s("Gradio for beginners","gradio tutorial for beginners python","app.py"),REVIEWVID],
  checks:[[1,T.gitlink,"b"],[1,"Create the repo's folder structure, README and requirements.txt","c"],[1,"Set up the team chat, a shared Kaggle dataset and the Sunday check-in","-"],[1,"Confirm the team ID (G##) and the submission dates with the lecturer","-"],[1,"Wireframe the 3 screens: input, diagnosis, retake or refer","d"],
    [2,"Write config.json: cut-offs, threshold, class names and seed 42","c"],[2,"Write the Action class and a decide() skeleton in ananse/agent.py","c"],[2,"Gradio app skeleton with a fake predictor (app.py)","c"],[2,"Show all three card types from the fake predictor","c"],[2,T.prCode,"c"],[2,"Write the M3 document: data, split, baseline, 5 logged failures","d"],[2,"Hand in M3: baseline and test set (17 Dec)","d!"],
    [3,"Crop mask: zero the other crop's classes and renormalise","c"],[3,"Decision function: RETAKE, DIAGNOSE or REFER, passing Sadiq's tests","c"],[3,"Case logger: one row per case in logs/cases.csv, no personal data","c"],[3,"Result cards in plain words: diagnosis, retake tip, referral","c"],[3,"Show confidence as High / Medium, never a raw number","c"],[3,"Write report §1: problem and beneficiaries","d"],[3,T.review,"b"],
    [4,"Wire the real model and agent into the app (with Wendy)","c"],[4,"Write report §3: agent design (PEAS, decision rule, actions)","d"],[4,"Write the M4 document: prototype, tests, comparison, open problems","d"],[4,"Hand in M4: prototype and revision (8 Jan)","d!"],[4,T.review2,"b"],
    [5,"Draft the full report: every section in, numbers checked","d"],[5,"Write report §8: conclusion, the answer to the research question","d"],[5,T.prDocs,"d"],[5,T.row,"d"],[5,T.demo,"-"],
    [6,"Final report edit with everyone, then export the PDF","d"],[6,"Submit every file before the deadline","-"],[6,"Practise explaining decide() and one real result out loud","-"],[6,T.mock,"-"],[6,T.viva,"-"]]},
 {id:"roland",name:"Roland Yeboah Tenkorang",init:"RY",sid:"22307097",github:"Rolie-CODE",role:"ML Lead · Model training",
  feature:"The perception model: a MobileNetV2 baseline, fine-tuning, the training runs and the frozen model-v1.0 (Wendy calibrates it and exports it to TFLite)",
  models:["notebooks/02_baseline","notebooks/03_finetune","models/"],branches:["baseline","finetune"],
  tasks:["Trains the baseline: frozen MobileNetV2 + a new 12-class head","Fine-tunes the top layers with augmentation and class weights","Hands the fine-tuned model to Wendy for calibration and the TFLite export","Freezes the model as model-v1.0 by 27 Dec, then runs the final test once with Sadiq","Writes report §4 (the model)"],
  study:[GITVID,s("Transfer learning with MobileNetV2 in Keras","transfer learning mobilenetv2 keras tutorial","The baseline"),s("Fine-tuning a pretrained CNN","fine tuning pretrained cnn keras unfreeze layers","Notebook 03"),REVIEWVID],
  checks:[[1,T.gitlink,"b"],[1,T.clone,"c!"],[1,"Pair with Gladys on duplicates and the split","-"],
    [2,"Baseline: frozen MobileNetV2 + a new 12-class head (notebook 02)","c"],[2,"Record the baseline's validation accuracy and macro-F1","d"],[2,"Log 5 baseline failures from the validation set for M3","d"],[2,T.prCode,"c"],
    [3,"Fine-tune the top layers with augmentation and class weights (notebook 03)","c"],[3,"Keep a table of every training run: name, settings, val macro-F1","d"],[3,"Freeze the model: tag model-v1.0 by 27 Dec","c!"],[3,T.review,"b"],
    [4,"Run the final test-set evaluation once (with Sadiq)","c"],[4,"Write report §4: model, training runs, calibration, threshold","d"],[4,T.review2,"b"],
    [5,T.prDocs,"d"],[5,T.readReport,"d!"],[5,T.row,"d"],[5,T.demo,"-"],
    [6,"Practise explaining training, calibration and the threshold out loud","-"],[6,T.mock,"-"],[6,T.viva,"-"]]},
 {id:"gladys",name:"Gladys Anobea Antwi",init:"GA",sid:"22376230",github:"anobea",role:"Data & Research Lead · Data & guidance",
  feature:"The data (CCMT raw images, duplicates, the 70/15/15 split, the frozen test list), the 12 guidance cards with sources, related work and error analysis",
  models:["notebooks/01_data_prep","data/","guidance.json","docs/datasheet"],branches:["data-prep","guidance-cards"],
  tasks:["Downloads CCMT, checks the licence and keeps cassava and maize","Removes near-duplicates and makes the stratified 70/15/15 split","Freezes the test set list for M3","Writes the 12 guidance cards from published extension advice, each cited","Writes related work, the dataset, error analysis and ethics sections"],
  study:[GITVID,s("pandas for beginners","pandas tutorial for beginners data analysis","Counting and splitting the data"),s("Data leakage and train/test splits","data leakage machine learning train test split explained","Why duplicates go before the split"),s("Perceptual hashing for duplicate images","perceptual hash duplicate image detection python imagehash","imagehash.phash"),s("Writing a literature review","how to write a literature review for a research project","Report §2"),REVIEWVID],
  checks:[[1,T.gitlink,"b"],[1,T.clone,"c!"],[1,"Download CCMT raw images and record the licence in data/LICENCE.txt","c"],[1,"Keep cassava and maize only, mapped to the 12 classes, with a class-count table","c"],[1,"Remove near-duplicates with a perceptual hash","c"],[1,"Make the stratified 70/15/15 split and commit data/splits.csv","c"],
    [2,"Check no image is in two splits, then freeze the test case list","c"],[2,"Spot-check 20 random images per class","-"],[2,"Write the 12 guidance cards in guidance.json, every card cited","c"],[2,T.prCode,"c"],[2,"Write the datasheet: origin, licence, cleaning, split, limits","d"],
    [3,"Write report §2: related work and the dataset","d"],[3,T.review,"b"],
    [4,"Check every guidance card against its source, with Joseph","-"],[4,"Take 30–50 field-check photos of leaves (with Sadiq)","-"],[4,T.review2,"b"],
    [5,"Error analysis: which classes get confused and why, with example images","d"],[5,"Write report §7: error analysis, limitations, safety and ethics","d"],[5,T.prDocs,"d"],[5,T.row,"d"],[5,T.demo,"-"],
    [6,"Practise explaining the data pipeline and one failure out loud","-"],[6,T.mock,"-"],[6,T.viva,"-"]]},
 {id:"wendy",name:"Wendy Afi Adeti",init:"WA",sid:"22392509",github:"Afi-1",role:"Backend · Calibration, export, pipeline & deployment",
  feature:"Calibration and the threshold (notebook 04), the TFLite export, the pipeline behind the app (photo → quality gate → model → decide() → card data → log), loading the TFLite model, the live link on Render and its speed, the slides and the demo video",
  models:["notebooks/04_threshold","models/ananse.tflite","ananse/pipeline.py","ananse/runtime.py","tests/test_pipeline.py"],branches:["calibration","pipeline","model-runtime","deploy"],
  tasks:["Agrees what predict() takes in and gives back, in week 1","Builds predict() with a fake mode first, so Joseph's screens never wait for the model","Calibrates Roland's model with temperature scaling, picks the threshold on validation data and exports it to TFLite","Loads the TFLite model once and chains quality → model → decide() → log","Tests predict() and handles bad input (not an image, the wrong crop)","Deploys the app on Render, keeps it under 2 s per image and tests it on phones","Makes the slides and the 5–8 minute demo video, and writes report §5"],
  study:[GITVID,s("Model calibration and temperature scaling","temperature scaling neural network calibration explained","Notebook 04"),s("Converting a Keras model to TensorFlow Lite","convert keras model to tensorflow lite tutorial","The export"),s("Running a TensorFlow Lite model in Python","tflite interpreter python inference tutorial","ananse/runtime.py"),s("Deploying a Python web app on Render","deploy python gradio app on render free","The live link"),s("Screen recording and editing a demo video","how to record and edit a screen recording demo video clipchamp","The demo video"),s("Designing clear presentation slides","presentation slide design tips for students","About 10 slides"),REVIEWVID],
  checks:[[1,T.gitlink,"b"],[1,T.clone,"c!"],[1,"Write the pipeline contract: what predict() takes and returns","d"],
    [2,"Pipeline skeleton: predict(image, crop) in ananse/pipeline.py with a fake mode","c"],[2,"Card data for all three actions: predict() returns what the app shows","c"],[2,T.prCode,"c"],
    [3,"Temperature scaling and threshold sweep on the validation set (notebook 04)","c"],[3,"Export to TFLite, check it matches Keras and time it on CPU","c"],[3,"Load the TFLite model once at start-up (ananse/runtime.py)","c"],[3,"Chain quality → model → decide() → log in predict()","c"],[3,"Tests for predict(): a clear leaf, a blurry photo, a non-leaf and bad input","c"],[3,T.review,"b"],
    [4,"Wire the real model and agent into the app (with Joseph)","c"],[4,"Deploy the app on Render and test it on two phones","c!"],[4,"Time predict() on the live app: under 2 s per image","c"],[4,"Write report §5: the app, its pipeline and deployment","d"],[4,T.review2,"b"],
    [5,"Take screenshots of all three cards for the report","d"],[5,"Make the slides (about 10)","d"],[5,"Record and edit the 5–8 minute demo video","-"],[5,T.prDocs,"d"],[5,T.row,"d"],
    [6,"Upload the demo video and the slides","-"],[6,"Practise explaining how a photo becomes a card out loud","-"],[6,T.mock,"-"],[6,T.viva,"-"]]},
 {id:"sadiq",name:"Sadiq Moro Ayariga",init:"SM",sid:"22273207",github:"DIQ7",role:"Testing · Quality gate & evaluation",
  feature:"The photo-quality gate (blur and brightness), the test plan and pytest tests, the final evaluation and the field check",
  models:["ananse/quality.py","tests/","notebooks/05_eval"],branches:["test-plan","quality-check","eval"],
  tasks:["Writes the test plan and the decision-rule test cases in week 1","Builds quality.py and tunes its cut-offs on 100 hand-labelled images","Reviews every pull request before it's merged","Writes unit and integration tests until they all pass","Runs the final test-set evaluation once with Roland, and the field check","Writes report §6 (evaluation)"],
  study:[GITVID,s("pytest for beginners","pytest tutorial for beginners python","The tests"),s("Blur detection with OpenCV (Laplacian variance)","opencv blur detection laplacian variance python","quality.py"),s("Precision, recall, F1 and the confusion matrix","confusion matrix precision recall f1 explained scikit-learn","The evaluation"),REVIEWVID],
  checks:[[1,T.gitlink,"b"],[1,T.clone,"c!"],[1,"Write the test plan and the decision-rule test cases (tests/test_decision.py)","c"],
    [2,"quality.py: blur (variance of the Laplacian) and brightness","c"],[2,"Tune the cut-offs on 100 hand-labelled images and save them in config.json","c"],[2,T.prCode,"c"],[2,"Review every PR before it's merged (roadmap rule)","-"],
    [3,"Unit tests for decide() with fake inputs: the roadmap's 7 cases","c"],[3,T.review,"b"],
    [4,"Unit and integration tests: all pass","c"],[4,"Run the final test-set evaluation once (with Roland)","c"],[4,"Metrics table, confusion matrix and precision–coverage curve on test","c"],[4,T.review2,"b"],
    [5,"Field check: run 30–50 of the team's own leaf photos through the agent","c"],[5,"Write report §6: evaluation, metrics, confusion matrix, field check","d"],[5,T.prDocs,"d"],[5,T.readReport,"d!"],[5,T.row,"d"],[5,T.demo,"-"],
    [6,"Practise explaining the quality gate and one failure out loud","-"],[6,T.mock,"-"],[6,T.viva,"-"]]},
];

/** The six milestones (phases). A task's `week` is its milestone number. */
export const PH = ["Set up & data","Baseline & M3","Model & agent","Integrate & M4","Evaluate & write","Submit & viva"];
/** When each milestone is due (shown as "by …"). M3, M4 and the final dates come from the handbook; 27 Dec is the roadmap's model freeze. */
export const DUE = ["Wed 9 Dec","Thu 17 Dec","Sun 27 Dec","Fri 8 Jan","Tue 12 Jan","14–15 Jan"];
export const MILES: [string, string][] = [
  ["Set up, data split","Everyone can push; CCMT downloaded and cleaned; splits.csv committed with no image in two splits; wireframes and test plan agreed"],
  ["Baseline, M3 handed in","Baseline val macro-F1 recorded; test list frozen; quality.py, guidance cards and the app skeleton in; M3 handed in by 17 Dec"],
  ["Model frozen, agent built","Fine-tuned, calibrated, threshold chosen, TFLite exported, model-v1.0 tagged by 27 Dec; decide() and the logger pass the tests"],
  ["Integrated, M4 handed in","Real photo in, correct card out; app live; tests pass; test set evaluated once; M4 handed in by 8 Jan"],
  ["Evaluated & written","Field check and error analysis done; every report section drafted; slides and demo video made"],
  ["Submitted & defended","Every file submitted, and everyone defends their own part at the viva"],
];
export const REQS: [string, string][] = [
  ["problem","Approved Ghana-relevant problem and use-case (M1 pitch)"],
  ["loop","Visible agent loop: input → decision → action → log"],
  ["proto","Working Python prototype, documented input and output, at least 5 automated tests"],
  ["split","Dev and test separated; test set frozen before final tuning"],
  ["eval","Fair baseline on the same split and cases, quantitative comparison, error analysis with ≥ 5 real failures"],
  ["ethics","Data provenance and permission, safeguards, AI-use disclosure"],
  ["rq","Short related-work review (≥ 5 sources, ≥ 3 papers) and one precise research question"],
  ["guid","Every guidance card cited; no pesticide names or doses; every diagnosis says to confirm with an officer"],
  ["field","Field check on 30–50 of the team's own leaf photos"],
  ["live","Live demo link works on a phone, and on the day"],
  ["d01","01 Final report: 10–14 pages, names and IDs filled in"],
  ["d02","02 Source code and 03 experiment artefacts"],
  ["d04","04 Data datasheet and 05 system card"],
  ["d06","06 Demo video, 5–8 minutes: a normal, an edge and a failure case"],
  ["d07","07 Contribution and AI-use log: every member wrote their own row"],
  ["d08","08 Research summary"],
  ["viva","Every member can explain their part, walk through one piece of code and interpret one failure"],
];
/** The parts of ANANSE and who builds each (Requirements page). [part, what it does, owner] */
export const MODELS: [string, string, string][] = [
  ["notebooks/01 + data/","Raw CCMT images, duplicates removed, the 70/15/15 split, the frozen test list","gladys"],
  ["guidance.json","12 guidance cards from published extension advice, each cited","gladys"],
  ["notebooks/02–03 + models/","Baseline, fine-tuning, the training runs, the frozen model-v1.0","roland"],
  ["notebooks/04 + ananse.tflite","Temperature calibration, the threshold, the TFLite export","wendy"],
  ["ananse/quality.py","Blur and brightness gate → RETAKE","sadiq"],
  ["ananse/agent.py + logger.py","decide() → DIAGNOSE / RETAKE / REFER, crop mask, case log","joseph"],
  ["app.py + ananse/cards.py","The Gradio app screens and the three result cards","joseph"],
  ["ananse/pipeline.py + runtime.py","predict(): quality → model → decide() → card data → log, and the live deployment","wendy"],
  ["tests/ + notebooks/05","pytest tests, the final evaluation, the field check","sadiq"],
  ["config.json","Every cut-off, the threshold and the class names (never in code)","joseph"],
];
/** Git targets per member. be = code commits, fe = writing commits (only docs/, *.md or slides changed). */
export const GT = {fe:2, be:4, total:8, pro:3, prr:2};

export const CURRENT_WEEK = 0;

/** The team repo the hub reads (owner/name). */
export const GITHUB_REPOS = ["DCIT313-AI-ANANSE/ananse"];

/** Tasks GitHub works out by itself, without a code in a PR. */
export const AUTO_TASKS = {
  link: T.gitlink,
  prCode: T.prCode,
  prDocs: T.prDocs,
  review: T.review,
  review2: T.review2,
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
 * Events loaded by the seed: the deadlines. Members add meetings on the Meetings page.
 * Ghana is on GMT, so 23:59 in Accra is "23:59Z".
 */
export const EVENTS: { title: string; details: string; startsAt: string; durationMinutes: number; kind: "meeting" | "deadline" | "other"; online: boolean; room: string }[] = [
  { title: "M3 due: baseline and test set", details: "Baseline results, the frozen test list and 5 logged failures. Joseph hands it in.", startsAt: "2026-12-17T23:59:00Z", durationMinutes: 1, kind: "deadline", online: false, room: "" },
  { title: "Model freeze (model-v1.0)", details: "Roadmap: no retraining after this. Roland tags model-v1.0.", startsAt: "2026-12-27T23:59:00Z", durationMinutes: 1, kind: "deadline", online: false, room: "" },
  { title: "M4 due: prototype and revision", details: "Working agent, tests, improved-vs-baseline comparison. Joseph hands it in.", startsAt: "2027-01-08T23:59:00Z", durationMinutes: 1, kind: "deadline", online: false, room: "" },
  { title: "Final package, demo and viva", details: "Report, code, artefacts, datasheet, system card, demo video, contribution log, research summary. Everyone defends their own part (14–15 Jan).", startsAt: "2027-01-14T08:00:00Z", durationMinutes: 600, kind: "deadline", online: false, room: "" },
];
