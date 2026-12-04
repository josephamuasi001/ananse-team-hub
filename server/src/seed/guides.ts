/**
 * Step-by-step guides for every checklist task and milestone (ANANSE).
 * Text inside `backticks` is shown as code in the hub.
 *
 * Ground rules repeated in the guides:
 *  - model-v1.0 is frozen and the test set has been used once: nobody retrains, re-tunes or
 *    copies new notebook outputs over the files in models/ or data/splits.csv;
 *  - numbers live in config.json, never in code; seed 42;
 *  - no invented advice, no pesticide names or doses, no personal data;
 *  - make your own commits, and log any AI help in ai_use_log.md (the handbook penalises
 *    undisclosed AI use and fabricated contributions).
 */
export interface Guide {
  steps: string[];
  doneWhen: string;
  tip?: string;
}

const g = (doneWhen: string, steps: string[], tip?: string): Guide => ({ steps, doneWhen, ...(tip ? { tip } : {}) });

const REPO = "https://github.com/josephamuasi001/Ananse-----";
const LIVE = "https://ananse.onrender.com/";

/* ---------------------------------------------------------------- shared pieces */

/** Team rule: commits must be your own, and AI help is disclosed. */
const OWN_COMMITS = "**Make every commit yourself**, from your own GitHub account: type and run `git commit` and `git push` yourself. If an AI tool helped you (explaining code, checking wording), that's allowed, but write it down in `ai_use_log.md`. Never let an AI tool commit, push, open or merge PRs for you, and never submit text you can't explain.";

const FROZEN = "**Never** change `models/`, `data/splits.csv`, `models/threshold.json` or the numbers in `config.json`. The model is frozen (tag `model-v1.0`) and the test set has been used once. Changing them now would break the evaluation.";

const OWN_WORDS = (sections: string, files: string): Guide => g(
  `${sections} reads in your own words, every number matches a file in \`results/\`, and the change is in a merged PR.`,
  [
    "Create a branch: `git checkout main`, `git pull`, then `git checkout -b docs/report-<your-name>`.",
    `Open \`docs/01_Final_Report.md\` and read ${sections} slowly. Open the files it relies on side by side: ${files}.`,
    "Rewrite the section in your own words. Keep it short and plain. Don't add claims you can't point to in a file.",
    "Check **every number** against its source file in `results/` or `results/tables/`. If something doesn't match, don't “fix” the number: tell Joseph in the team chat.",
    "Keep the citations as they are (Author, year) and don't add a source you haven't opened yourself.",
    OWN_COMMITS,
    "Commit (`git commit -m \"Rewrite report §… in my own words\"`) and push. Put it in your writing PR, with `Done: <task code>` in the description.",
  ],
  "You will be asked about this section in the viva. If you can't explain a sentence, change it until you can.",
);

/* ---------------------------------------------------------------- everyone */

const GUIDES: Record<string, Guide> = {
  "Link your Git email to your GitHub account": g("Your commits on GitHub show your photo and link to your profile. The hub ticks this itself after your first commit on main.", [
    "In a terminal run `git config --global user.email` to see which email your commits use.",
    "On GitHub go to **Settings → Emails** and check that exact email is listed and verified. If it isn't, add it and click the link in the verification email.",
    "Or make Git use your GitHub email: `git config --global user.email \"you@example.com\"` and `git config --global user.name \"Your Name\"`.",
    "Make your first small real commit on a branch, get it merged, and open it on GitHub: your photo and username should appear next to it.",
  ], "Commits made before the email is linked aren't credited to you, so do this first."),

  "Clone the repo, run the tests and open the app on your laptop": g("`pytest` shows every test passing and the app opens at http://127.0.0.1:7860 on your laptop.", [
    `Accept Joseph's invitation to the repo, then clone it: \`git clone ${REPO}.git ananse\` and \`cd ananse\`.`,
    "Make an environment and install: `python -m venv .venv`, then `.venv\\Scripts\\Activate.ps1` (macOS/Linux: `source .venv/bin/activate`), then `pip install -r requirements.txt`.",
    "If PowerShell blocks `Activate.ps1`, run once: `Set-ExecutionPolicy -Scope CurrentUser RemoteSigned`.",
    "Run the tests: `pytest`. Every test should pass. Note how many there are.",
    "Run the app. On Windows the real model needs Python 3.11 with TensorFlow (README **Part A**): `py -3.11 -m venv .venv311`, then `.venv311\\Scripts\\python.exe -m pip install -r requirements.txt tensorflow-cpu`, then `.venv311\\Scripts\\python.exe app.py`.",
    "Open http://127.0.0.1:7860, pick a crop, upload a leaf photo and see which card comes back.",
    `Also open the live app: ${LIVE} (it sleeps when idle, so the first visit can take about a minute).`,
  ], "Stuck on an error? Post the exact message in the hub's Chat. Don't change config.json to make it run (e.g. fake_model): that's only for demo mode."),

  "Open your code PR": g("Your PR with code changes is open, describes what it does and how to test it, and a teammate has been asked to review it. The hub ticks this itself.", [
    "Start from the latest main: `git checkout main`, `git pull`, then `git checkout -b code/<task>-<your-name>` (e.g. `code/blur-edge-test-sadiq`).",
    OWN_COMMITS,
    "Commit in small, real steps with clear messages, e.g. `git commit -m \"Add test for a photo exactly at blur_min\"`.",
    "Before pushing, run `pytest`: every test must pass.",
    FROZEN,
    "Push: `git push -u origin code/<task>-<your-name>`. On GitHub click **Compare & pull request** (base: `main`).",
    "In the description say what it changes and how to check it. **Let the hub tick your tasks:** add one line per task this PR finishes, e.g. `Done: SM-7KQ` (click a task's code on the hub to copy it).",
    "Ask Sadiq to review it (he reviews every PR) and a teammate to merge it. **Never merge your own PR.**",
  ], "A PR counts as code when it changes files outside docs/ and *.md."),

  "Open your writing PR": g("Your PR with writing changes (docs/, the report, the datasheet…) is open and a teammate has been asked to review it. The hub ticks this itself.", [
    "Start from the latest main: `git checkout main`, `git pull`, then `git checkout -b docs/<task>-<your-name>` (e.g. `docs/report-s2-gladys`).",
    OWN_COMMITS,
    "Edit only the writing files for your task (`docs/…`, `*.md`). Commit with clear messages, e.g. `git commit -m \"Rewrite report §2 in my own words\"`.",
    "Push: `git push -u origin docs/<task>-<your-name>` and open the pull request on GitHub (base: `main`).",
    "In the description list the sections you changed, and add `Done: <task code>` for every task it finishes.",
    "Ask Sadiq to review and a teammate to merge. **Never merge your own PR.** If they ask for changes, push new commits to the same branch.",
  ], "Two people editing the same file causes conflicts. Say in the Chat which section you're editing, and pull main often."),

  "Review and merge a teammate's PR": g("You reviewed, approved and merged a teammate's PR, and main still passes `pytest`. The hub sees the merge on GitHub and ticks this for you.", [
    "Pick an open PR from a teammate (never your own) and say in the Chat that you're taking it.",
    "Open the **Commits** tab: the commits must come from your teammate's own account.",
    "Open **Files changed** and read every line. Check: does it only change what the PR says? No changes to `models/`, `data/splits.csv`, `models/threshold.json` or the numbers in `config.json`? No photos of people, no personal data, no pesticide names or doses?",
    "For writing: does every number match `results/`? Does it read clearly?",
    "For code: test it yourself with `git fetch`, `git checkout <their-branch>`, then `pytest`.",
    "Leave comments on specific lines. When it's good, click **Review changes → Approve**, then **Merge pull request**.",
    "Update your own copy: `git checkout main` and `git pull`.",
  ], "Sadiq reviews every PR first (roadmap rule); any teammate other than the author can then merge."),

  "Write your own row in the contribution log (doc 07), and log any AI help you used": g("Your row in `docs/07_Team_Contribution_and_AI_Use_Log.md` says truthfully what you did, with evidence, and your AI use is disclosed.", [
    "Open `docs/07_Team_Contribution_and_AI_Use_Log.md` on a `docs/` branch.",
    "In section 1, replace `[ID]` with your student ID, and fill **What they actually did** with only the work you really did (use this hub's ticked tasks as your list).",
    "Under **Evidence**, give links: your merged PRs, your commits, Kaggle notebook versions, dates.",
    "If you used an AI tool (for example to explain code or check wording), add it to section 4 and to `ai_use_log.md`: which tool, what for, and how you checked its output.",
    "Add your own sentence to section 5 (reflection): what you'd do differently.",
    "Commit, push and include it in your writing PR.",
  ], "The handbook (§10.2, §11) penalises fabricated contributions and undisclosed AI use, and each of you is examined alone. Write only what you can defend."),

  "Read the whole report draft and send your corrections": g("You've read every page of the report and sent your corrections to Joseph (or made them in a PR).", [
    "Open `docs/01_Final_Report.md` (or the PDF Joseph shares) and read it from start to end.",
    "Mark anything unclear, wrong, or that you can't explain. Check the numbers in your own sections against `results/`.",
    "Small fixes (typos, wording): make them in a `docs/` PR. Bigger points: post them in the Chat for Joseph.",
    "Check the report is 10–14 pages (handbook).",
  ]),

  "Record your part of the demo video": g("Your part of the 5–8 minute demo is recorded and sent to Wendy.", [
    "Open `docs/06_Demo_Script.md` and find the rows for your part (agree them with Wendy first).",
    `Open the live app ${LIVE} two minutes early so it's awake, or run it on your laptop.`,
    "Prepare the photos the script lists (a clear leaf, a similar disease, a dark photo, a blurry photo, a non-leaf).",
    "Record your screen and voice (Windows: **Win + G**, or Clipchamp → Record screen). Say it in your own words.",
    "Send the file to Wendy by the date she sets.",
  ], "Show a normal, an edge and a failure case across the video: the handbook asks for all three."),

  "Do a mock viva with a teammate": g("A teammate has asked you the three viva questions and you answered each without notes.", [
    "Open `docs/VIVA_GUIDE.md`. The examiner checks three things, 1 mark each: the problem and **your** contribution, one piece of code walked through **without help**, and one real result or failure.",
    "Book 20 minutes with a teammate (use the hub's Meeting room).",
    "Let them ask: explain the problem in 30 seconds; walk through your code option; interpret your result or failure; then a surprise question from the “Likely questions” table.",
    "Ask them to change a test input live (e.g. `\"blur_min\": 50` in a copy of config.json) and explain what happens. Then undo it.",
    "Swap roles and examine them.",
  ], "Be honest about AI help if asked (VIVA_GUIDE: “Be honest about AI help”). Never claim something you can't explain."),

  "Defend your part at the viva": g("You've done your individual viva.", [
    "The day before: run `pytest` and the app on your laptop, and re-read your viva option in `docs/VIVA_GUIDE.md`.",
    `On the day: open ${LIVE} a few minutes early so it's awake, with your code open in an editor.`,
    "Answer in your own words. If you don't know, say so and explain how you'd find out.",
  ]),

  /* ---------------------------------------------------------------- Joseph */

  "Add every teammate as a collaborator on the ANANSE repo": g("All five members can push a branch and open a PR.", [
    `Open ${REPO} → **Settings → Collaborators → Add people**.`,
    "Invite Roland (Rolie-CODE), Gladys (anobea), Wendy (Afi-1) and Sadiq (ask him for his username) with **Write** access.",
    "Check each one has accepted (they show as collaborators, not “pending”).",
    "Optional: **Settings → Branches → Add rule** for `main`: require a pull request with 1 approval before merging.",
  ]),
  "Confirm the team ID (G##) and the submission dates with the lecturer": g("The team ID and the M3, M4 and final dates are confirmed and posted on the hub.", [
    "Ask the lecturer or TA for the group's team ID and confirm the dates: M3 17 Dec, M4 8 Jan, final package, demo and viva 14–15 Jan.",
    "Post them as an announcement on the hub's Chat page.",
    "If a date changes, edit the event on the Meetings page so everyone's reminders update.",
  ]),
  "Post the team rules and the Sunday check-in time on the hub": g("The rules and the weekly check-in are on the hub, and everyone has seen them.", [
    "On the Chat page post an announcement with the rules from the Requirements page: branches, PRs reviewed by Sadiq, numbers in config.json, seed 42, the frozen model, own commits, AI use logged.",
    "On the Meetings page add the weekly 30-minute check-in (Sunday evening, online). Everyone can turn on reminders.",
  ]),
  "Put team ID, names and student IDs in docs/M3_Baseline_and_Test_Set.md": g("M3's title block has the team ID and every member's name and ID, in a merged PR.", [
    "On a `docs/` branch open `docs/M3_Baseline_and_Test_Set.md`.",
    "Fill in the team ID and every member's name and student ID (they're on each member page of this hub).",
    "Read the whole document once and check each number against `results/`.",
    "Commit, push and open the PR with `Done: <task code>`.",
  ]),
  "Hand in M3: baseline and test set (17 Dec)": g("M3 is handed in before 17 Dec and the receipt is posted in the Chat.", [
    "Build the file: `python docs/build_submission.py` (needs `pypandoc_binary`), or export the markdown to PDF.",
    "Check the PDF opens and shows the names and IDs.",
    "Upload it where the lecturer asked, before the deadline, and post a screenshot of the confirmation in the Chat.",
  ]),
  "Explain choose_action() and the logger to the team in a meeting": g("Everyone has heard how the decision rules and the logger work, and can ask questions.", [
    "Book a meeting on the hub (Meetings page) and share your screen.",
    "Walk through `ananse/agent.py → choose_action()`: rule 1 RETAKE on a bad photo, rule 2 DIAGNOSE at or above the threshold (with `math.isclose`), rule 3 REFER.",
    "Show `ananse/logger.py`: one row per case in `logs/cases.csv`, no photo, no personal data.",
    "Run one test live: `pytest tests/test_agent.py -v`.",
  ], "Each teammate's own part connects to these rules: Roland's threshold, Sadiq's quality gate, Wendy's cards."),
  "Run notebook 06 on Kaggle and add its results (frozen baseline on the test set)": g("Notebook 06 has run, `results06.zip` is unzipped into `results/`, and it's in a merged PR.", [
    "Make a new version of the `ananse-code` Kaggle dataset from the latest main (README **Part B**, step 1).",
    "Import `notebooks/06_baseline_and_traces.ipynb`, add the CCMT dataset, `ananse-code` and notebook 02's output, choose CPU, and **Save Version → Save & Run All**.",
    "Download `results06.zip` and unzip it into `results/`.",
    "Do not change the threshold or anything else because of what it shows: it's the frozen baseline on the same test cases, for comparison only.",
  ]),
  "Rebuild the evaluation tables with notebook 06's numbers": g("`results/tables/` is rebuilt and the report tables show notebook 06's row.", [
    "Run `python evaluation/make_tables.py`.",
    "Check `results/tables/baseline_vs_agent.csv` now has the frozen baseline on the test set.",
    "Update Table 4 in the report and tick ⏳ items in `docs/HANDBOOK_CHECKLIST.md`.",
    "Commit with your notebook 06 results and open your code PR.",
  ]),
  "Update docs/M4_Prototype_and_Revision.md with the final numbers and names": g("M4 has the final numbers, names and IDs, in a merged PR.", [
    "On a `docs/` branch update `docs/M4_Prototype_and_Revision.md`: names, IDs, team ID.",
    "Check §3 against notebook 06's numbers and that the test count matches `pytest`.",
    "Fill §5 (feedback log) only with feedback that was really collected with the lecturer's approval. Otherwise leave it saying none was collected.",
  ]),
  "Hand in M4: prototype and revision (8 Jan)": g("M4 is handed in before 8 Jan and the receipt is posted in the Chat.", [
    "Build the file (`python docs/build_submission.py`) and check it opens.",
    "Upload it where the lecturer asked, and post the confirmation in the Chat.",
  ]),
  "Rewrite report §1 (problem) and §3.1–3.2 (agent design) in your own words": OWN_WORDS("§1 and §3.1–3.2", "the M1 pitch, `ananse/agent.py`, `docs/figures/agent_loop.png`"),
  "Rewrite report §6 (conclusion: the answer to the research question) in your own words": OWN_WORDS("§6 (the conclusion)", "`results/summary.json`, `results/tables/baseline_vs_agent.csv`"),
  "Put names, IDs and the team ID on every document": g("Every document (01–08, M3, M4) shows the team ID, names and IDs: no `[ID]` or `[G##]` left.", [
    "Search the repo for placeholders: `git grep -n \"\\[ID\\]\\|\\[G##\\]\\|\\[ \\]\"`.",
    "Fill each one in, or ask the member it belongs to (never invent a contribution).",
    "Fill the team contact in `docs/05_System_Card.md`.",
  ]),
  "Build the submission files with python docs/build_submission.py": g("`submission/` has every file 01–08 and each one opens.", [
    "Pull the latest main and run `pytest` (all pass).",
    "Run `python evaluation/make_tables.py`, `python docs/make_figures.py`, then `python docs/build_submission.py` (in `.venv311`, with `pypandoc_binary`).",
    "Open each file in `submission/` and check page count (report 10–14 pages), names and figures.",
  ]),
  "Submit all eight files (01–08) before the deadline": g("All eight files are submitted and the confirmation is posted in the Chat.", [
    "Check the Requirements page: every item ticked.",
    "Upload 01–08 where the lecturer asked. Include the GitHub link and the live link.",
    "Post the confirmation in the Chat.",
  ]),
  "Practise viva Option A (the decision rules) and result 1 (precision 0.898) out loud": g("You can explain choose_action() and the 0.898 result out loud without notes.", [
    "Read `docs/VIVA_GUIDE.md` Part 2 **Option A** and Part 3 **result 1**.",
    "With `ananse/agent.py` open, explain each rule aloud, then why the function has no side effects.",
    "Explain 0.898 vs 0.90: the 95% interval, why the threshold was not changed after seeing the test set.",
  ]),

  /* ---------------------------------------------------------------- Roland */

  "Read notebooks 02–04 and models/README.md, and list what you don't understand": g("You've read the three notebooks and posted your list of questions in the Chat.", [
    "Open `notebooks/02_baseline.ipynb`, `03_finetune.ipynb` and `04_calibrate_threshold.ipynb` on GitHub (outputs are saved, so you see the results).",
    "Read `models/README.md` and `config.json` → `training` and `calibration`.",
    "Write down every line you couldn't explain to a classmate, and post the list in the Chat. Study videos on your page cover most of it.",
  ]),
  "Re-run notebook 02 (baseline) on your own Kaggle account and record the validation macro-F1": g("Notebook 02 has run on your Kaggle account and you've posted its validation macro-F1 (expected about 0.866) in the Chat.", [
    "Follow README **Part B**: upload the repo as your own private Kaggle dataset `ananse-code`, and add the CCMT dataset.",
    "Import `notebooks/02_baseline.ipynb`, turn on **GPU** and Internet, add both inputs, and **Save Version → Save & Run All**.",
    "When it finishes, note the validation accuracy and macro-F1. Compare with the saved notebook (about 0.866).",
    "Small differences are normal on a GPU. Write down any difference and why you think it happened.",
    FROZEN,
  ], "Keep this Kaggle version: it's your evidence (link it in doc 07)."),
  "Write the baseline results in M3 §3 in your own words": OWN_WORDS("M3 §3 (baseline results) in `docs/M3_Baseline_and_Test_Set.md`", "notebook 02's output, `results/tables/baseline_vs_agent.csv`"),
  "Explain the baseline to the team: frozen MobileNetV2 + a new 12-class head": g("You've explained the baseline in a team meeting and answered questions.", [
    "Prepare 3 points: what transfer learning is; what's frozen and what's trained; the result (validation macro-F1 ≈ 0.866).",
    "Show the model-building cell in notebook 02 during a hub meeting.",
    "Explain why the two trivial baselines (most common class) score so low on macro-F1.",
  ]),
  "Re-run notebooks 03–04 and check you get T ≈ 1.19 and threshold 0.50 again": g("Notebooks 03 and 04 have run on your account and you've posted T and the threshold in the Chat.", [
    "Import `03_finetune.ipynb`, add notebook 02's output as input, GPU on, **Save & Run All**.",
    "Then `04_calibrate_threshold.ipynb` with 03's output. Note the temperature T (frozen value 1.1859) and the threshold the rule picks (frozen value 0.50).",
    "Explain the rule in your own words: the lowest of 0.50, 0.55, …, 0.95 whose **validation** precision is ≥ 0.90.",
    "**Do not** copy your new `threshold.json` or `.tflite` into `models/`. The frozen ones stay.",
  ]),
  "Add a reproduction note to models/README.md: your run, date and numbers": g("`models/README.md` has a short “Reproduced by” note with your run, in a merged PR.", [
    "On a `code/` branch, add a section **Reproduction check** to `models/README.md`: date, your Kaggle notebook versions, validation macro-F1, T, threshold, and any differences from the frozen values.",
    "Commit, push and open your code PR with `Done: <task code>`.",
  ]),
  "Time 100 TFLite predictions on your laptop and note the mean": g("You know the mean prediction time on your laptop and it's in your reproduction note.", [
    "In `.venv311`, open Python in the repo folder.",
    "Load the agent with the real model (see how `app.py` does it), then time 100 calls on one test photo with `time.perf_counter()`.",
    "Compare with the report (about 18 ms per image; target under 2 s).",
  ]),
  "Write the model problems in M4 §6 (unresolved problems) in your own words": OWN_WORDS("M4 §6 items about the model (in `docs/M4_Prototype_and_Revision.md`)", "`results/tables/top_confusions.csv`, `results/tables/per_class.csv`"),
  "Rewrite report §3.4–3.5 and §5.1 (model, calibration, threshold) in your own words": OWN_WORDS("§3.4–3.5 and §5.1", "`models/threshold.json`, notebooks 02–04"),
  "Practise viva Options C (calibration) and E (training) out loud": g("You can explain temperature scaling, the threshold rule and fine-tuning without notes.", [
    "Read `docs/VIVA_GUIDE.md` Part 2 **Option C** and **Option E**.",
    "Explain aloud: why T > 1 softens over-confident outputs; how T was picked (lowest NLL on validation); the crop mask; why BatchNorm stays frozen when fine-tuning; class weights; early stopping.",
  ]),

  /* ---------------------------------------------------------------- Gladys */

  "Read notebook 01, data/DATA_NOTES.md and the datasheet (doc 04)": g("You've read them and posted your questions in the Chat.", [
    "Open `notebooks/01_data_prep.ipynb` on GitHub and follow it cell by cell: folder mapping, pHash, union-find, conflicting labels, the stratified split.",
    "Read `data/DATA_NOTES.md`, `data/README.md` and `docs/04_Data_Datasheet.md`.",
    "Post anything you can't explain in the Chat.",
  ]),
  "Check data/LICENCE.txt against the CCMT page on Mendeley Data": g("You've confirmed the licence text matches the dataset page (or flagged a difference).", [
    "Open the CCMT page on Mendeley Data (DOI 10.17632/bwh3zbpkpv.1).",
    "Compare its licence with `data/LICENCE.txt` and the citation in the datasheet (Mensah et al., 2023).",
    "Post “licence checked on <date>” in the Chat, or a fix in a `docs/` PR.",
  ]),
  "Check data/splits.csv yourself: no image in two splits, and the class counts match": g("You've checked with your own few lines of Python that no path is in two splits, and the counts match.", [
    "In the repo, open Python: `import pandas as pd; df = pd.read_csv(\"data/splits.csv\")`.",
    "Check no path appears twice: `df.path.duplicated().sum()` should be 0.",
    "Count per class and split: `df.groupby([\"label\",\"split\"]).size().unstack()` and compare with `data/class_counts.csv`.",
    "Post the result in the Chat. Don't edit splits.csv.",
  ]),
  "Spot-check 20 random images per class on Kaggle (240 in all)": g("You've looked at 20 random images in each of the 12 classes and listed suspicious ones.", [
    "In a Kaggle notebook with the CCMT dataset, read `data/splits.csv` (from `ananse-code`) and pick 20 random rows per class with `random_state=42`.",
    "Show them in a grid with their labels and look at each one.",
    "List file names that look mislabelled, or aren't a plant at all, with the reason.",
  ], "Do NOT drop or move images in the frozen split. The list goes in the datasheet as a known limitation."),
  "Record the mislabelled images in the datasheet (don't change the frozen split)": g("The datasheet lists the spot-check: how many checked, what was found, in a merged PR.", [
    "On a `docs/` branch, add a short **Spot-check** paragraph to `docs/04_Data_Datasheet.md`: date, 240 images checked, how many looked wrong per class, a few file names.",
    "Say clearly the split was not changed, because the model was already frozen.",
    "Commit, push and include it in your writing PR.",
  ]),
  "Open every source link in guidance.json and confirm each card matches its source": g("Every one of the 12 cards has been read against its source and you've noted any mismatch.", [
    "Open `guidance.json`. For each class, open the link in `source`.",
    "Check `what_it_is` and `next_steps` say the same thing as the source, in plainer words. Nothing extra.",
    "Check there are **no pesticide names and no doses** anywhere.",
    "Note each card as OK, or what needs changing.",
  ], "If a link is dead, find the same document on the publisher's site. Never replace it with a source you haven't read."),
  "Record the guidance check: date, what you checked and any fixes": g("The guidance check is recorded (and any fix made) in a merged PR.", [
    "On a `docs/` branch: fix any card that didn't match its source, wording only.",
    "Update the `_comment` at the top of `guidance.json` (or doc 07) with “Checked against sources by <name> on <date>”.",
    "Run `pytest`: tests check every class has a card.",
    "Commit and include it in your writing PR.",
  ]),
  "Take 30–50 field-check photos of cassava and maize leaves with Sadiq": g("30–50 leaf photos are in `field_photos/<crop>/<expected>/` on Sadiq's laptop.", [
    "Read the top of `evaluation/field_check.py` together.",
    "**Turn off “save location”** in the phone camera. Photograph leaves only: no people, no faces, no house numbers.",
    "Go to a campus garden, a nearby farm or a market. Take cassava and maize leaves: healthy and sick, plus a few “not a leaf” photos.",
    "Sort them into folders `field_photos/cassava/<class or unsure>/` and `field_photos/maize/...`. Use `unsure` when you don't know.",
  ], "Photos never go into git (field_photos/ is local only)."),
  "Check the report's 12 references open and match their DOI or publisher page": g("All 12 references open and match, or you've flagged the ones that don't.", [
    "Open the References section of `docs/01_Final_Report.md`.",
    "For each: open the DOI or link, and check authors, year, title and journal match exactly.",
    "Fix formatting in a `docs/` PR; report anything wrong in the Chat.",
  ]),
  "Rewrite report §2 (related work) and §3.3 (dataset) in your own words": OWN_WORDS("§2 and §3.3", "the references themselves, `docs/04_Data_Datasheet.md`, `data/class_counts.csv`"),
  "Rewrite report §5.4 (error analysis) and the ethics and limitations in §6 in your own words": OWN_WORDS("§5.4 and the ethics and limitations in §6", "`results/tables/failure_log.csv`, `results/tables/top_confusions.csv`, `docs/05_System_Card.md`"),
  "Practise viva Option D (the data pipeline) and failure T0410 out loud": g("You can explain pHash de-duplication, the split and failure T0410 without notes.", [
    "Read `docs/VIVA_GUIDE.md` Part 2 **Option D** and Part 3 **failure T0410**.",
    "Explain aloud: what pHash is, why ≤ 4 bits means a near-duplicate, why de-duplicate **before** splitting, why the 225 conflicting groups were dropped, the 70/15/15 split with seed 42.",
  ]),

  /* ---------------------------------------------------------------- Wendy */

  "Read app.py and ananse/cards.py, then try all three actions in the app": g("You've read both files and made the app show DIAGNOSE, RETAKE and REFER.", [
    "Read `app.py` (the Gradio page) and `ananse/cards.py` (how each action becomes a card).",
    "Run the app on your laptop and make each card appear: a clear leaf (DIAGNOSE), a very dark or blurry photo (RETAKE), a non-leaf or unclear case (REFER).",
    "Note where each card's text comes from (`guidance.json` for diagnoses).",
  ]),
  "Test the live app on two phones over mobile data and note any problems": g("You've used the live app on two phones over mobile data and posted what worked and what didn't.", [
    `Open ${LIVE} on two different phones, on mobile data (not Wi-Fi). Wait for it to wake.`,
    "Take a photo with the camera and upload one from the gallery. Try both crops.",
    "Note: load time, whether buttons are easy to tap, whether the card is readable.",
    "Post the notes in the Chat. They feed your interface improvement.",
  ]),
  "Draw the three screens as they are now (input, diagnosis, retake or refer)": g("A simple drawing of the three screens is shared with the team.", [
    "Sketch on paper or in any drawing tool: (1) input with crop choice and photo, (2) the diagnosis card, (3) the retake or refer card.",
    "Mark what you'd improve. Share it in the Chat.",
  ]),
  "Make one real improvement to the interface (wording or layout, never the rules or numbers)": g("One clear interface improvement is merged, and `pytest` still passes.", [
    "Pick one problem from your phone test (e.g. a clearer retake tip, bigger text, a clearer referral message).",
    "On a `code/` branch, change only `app.py` or `ananse/cards.py` wording or layout.",
    FROZEN,
    "Keep the safety rules: every diagnosis still says to confirm with an extension officer, and REFER never shows a guess.",
    "Run `pytest` and the app, check all three cards, then commit and open your code PR.",
  ]),
  "Take clean screenshots of all three cards for the report": g("Screenshots of the three cards are in `docs/figures/` in a merged PR.", [
    "Make each card appear in the app (desktop width and phone width in browser dev tools).",
    "Save them as `docs/figures/card_diagnose.png`, `card_retake.png`, `card_refer.png`.",
    "Use dataset photos or your own leaf photos: no people.",
    "Commit and include them in your writing PR.",
  ]),
  "Write M4 §4 (safety and abstention demonstration) in your own words": OWN_WORDS("M4 §4 (in `docs/M4_Prototype_and_Revision.md`)", "your screenshots, `results/tables/action_outcomes.csv`"),
  "Make the slides (about 10)": g("About 10 slides are ready and in the repo (as PDF) in a merged PR.", [
    "Slides: problem, the agent loop, data, model, decision rule, live demo, results, limitations, team.",
    "Use the figures in `docs/figures/` and `results/` (confusion matrix, precision–coverage).",
    "Ask each member to check the slide about their part.",
    "Save as PDF in `docs/slides.pdf` and add it in your writing PR.",
  ]),
  "Record and edit the 5–8 minute demo video with docs/06_Demo_Script.md": g("The edited video is 5–8 minutes and shows a normal, an edge and a failure case.", [
    "Collect each member's recorded part.",
    "Join them in Clipchamp (or similar) following `docs/06_Demo_Script.md`. Add short titles between parts.",
    "Check length (5–8 minutes; the handbook overrides the roadmap's 2 minutes), sound and readability.",
    "Share it with the team to check before uploading.",
  ]),
  "Rewrite report §4 (implementation: the interface) in your own words": OWN_WORDS("the interface part of §4", "`app.py`, `ananse/cards.py`, your screenshots"),
  "Upload the demo video (06_Demonstration.mp4) and the slides": g("The video and slides are uploaded and the confirmation is posted in the Chat.", [
    "Name the video `06_Demonstration.mp4`.",
    "Upload it with the slides where the lecturer asked (with Joseph), and post the confirmation.",
  ]),
  "Practise explaining how a photo becomes a card (app.py → agent → cards) out loud": g("You can trace one photo from upload to card without notes.", [
    "With the code open, follow one photo: `app.py` receives it → `Agent.decide()` → quality gate → model → `choose_action()` → `cards.py` builds the card → the logger writes a row.",
    "Explain why REFER never shows a guess, and why the confidence shows as words, not a raw number.",
  ]),

  /* ---------------------------------------------------------------- Sadiq */

  "Send Joseph your GitHub username so the hub can credit your work": g("Your GitHub username is in the hub, and you're a collaborator on the repo.", [
    "Make a GitHub account if you don't have one.",
    "Send your username to Joseph in the Chat. He adds it to the hub data and invites you to the repo.",
  ]),
  "Read every test in tests/ and what it checks": g("You can say in one line what each test checks.", [
    "Open `tests/test_agent.py`, `tests/test_parts.py` and `tests/test_setup.py`.",
    "For each test, write one line: input → expected result (compare with the roadmap's table in Phase 5).",
    "Run them with names: `pytest -v`.",
  ]),
  "Write one new test of your own (e.g. a photo exactly at blur_min)": g("Your new test is in `tests/`, passes, and is merged.", [
    "Pick an edge case not yet tested, e.g. a photo whose blur score is exactly `blur_min`, or brightness exactly 40 or 220.",
    "Write it in `tests/test_parts.py` using the existing fakes (no real model needed). Read the numbers from config, never hard-code them.",
    "Run `pytest -v`: your test passes and so does everything else.",
    "Commit and open your code PR with `Done: <task code>`.",
  ]),
  "Hand-check 50 good and 50 degraded photos against the quality gate": g("You've run 100 photos through `quality.py` and posted how many it got right.", [
    "Take 50 validation photos (from `data/splits.csv`, split = val) and make 50 bad copies: blur them and darken them (Pillow or OpenCV).",
    "Run each through the quality check (`ananse/quality.py`) and count passes and fails.",
    "Post the counts in the Chat and add them to your field-check notes. Don't change the cut-offs.",
  ], "This is the roadmap's optional check (HANDBOOK_CHECKLIST: 'Sadiq hand-checks 50 good + 50 degraded')."),
  "Run the field check with python evaluation/field_check.py": g("The field check ran on 30–50 photos and wrote `results/field_check.csv` and `results/tables/field_check.md`.", [
    "Put the photos from Gladys in `field_photos/<crop>/<expected>/` (see the top of `evaluation/field_check.py`).",
    "Run `.venv311\\Scripts\\python.exe evaluation/field_check.py` (it needs the real model).",
    "Read the table: what was diagnosed, retaken, referred, and any UNSAFE result (a non-leaf diagnosed).",
  ]),
  "Commit the field-check table (never the photos)": g("The field-check results are in a merged PR, with no photos.", [
    "On a `code/` branch add `results/field_check.csv` and `results/tables/field_check.md` only.",
    "Check `git status`: no `field_photos/` files staged.",
    "Commit and open the PR.",
  ]),
  "Re-run python evaluation/make_tables.py and confirm the tables don't change": g("You re-ran the tables and `git status` shows no changes (or you reported the difference).", [
    "On a clean main, run `python evaluation/make_tables.py`.",
    "Run `git status` and `git diff results/tables`: nothing should change, which shows every table comes from the saved predictions.",
    "Post the result in the Chat.",
  ]),
  "Review every PR before it's merged (roadmap rule)": g("Every PR merged in this milestone has your review.", [
    "Watch the repo (**Watch → All activity**) so you're notified of new PRs.",
    "Review each one with the checklist in **Review and merge a teammate's PR**, and approve or request changes.",
  ]),
  "Write report §5.6 (field check) in your own words": OWN_WORDS("§5.6 (field check)", "`results/tables/field_check.md`"),
  "Rewrite report §5.2–5.3 (evaluation) and §5.7 (threats to validity) in your own words": OWN_WORDS("§5.2–5.3 and §5.7", "`results/summary.json`, `results/tables/confidence_intervals.csv`, `results/tables/threshold_tradeoff.csv`"),
  "Practise viva Option B (the quality gate) and failure T1144 out loud": g("You can explain the quality gate and failure T1144 without notes.", [
    "Read `docs/VIVA_GUIDE.md` Part 2 **Option B** and Part 3 **failure T1144**.",
    "Explain aloud: variance of the Laplacian, why photos are shrunk to 512 px first, why blur_min is 5 (not 100), and why insect close-ups get RETAKE.",
  ]),
};

const FALLBACK = g("The task is finished and checked.", [
  "Re-read the task and agree the details with any teammate it affects.",
  "Do it on a branch in small commits, if it changes files.",
  "Check the result, then push and include it in your next pull request.",
]);

export function guideFor(text: string): Guide {
  return GUIDES[text] ?? FALLBACK;
}
export const hasGuide = (text: string) => text in GUIDES;

/* ---------------------------------------------------------------- milestones */

export interface MilestoneGuide extends Guide { goal: string }

export const MILESTONE_GUIDES: MilestoneGuide[] = [
  {
    goal: "Everyone can work in the repo and knows exactly which part of ANANSE they own.",
    steps: [
      "Joseph adds everyone as a collaborator and posts the rules and the Sunday check-in.",
      "Everyone links their Git email, clones the repo, runs `pytest` and the app.",
      "Everyone reads their own part (see “Your part” on your page) and posts questions in the Chat.",
      "Everyone agrees: make your own commits, log AI help, never touch the frozen model, split or threshold.",
    ],
    doneWhen: "Every M1 task is ticked.",
  },
  {
    goal: "M3 (baseline and test set) is handed in by 17 Dec, and the team understands the baseline and the data.",
    steps: [
      "Roland re-runs the baseline and explains it; Gladys checks the licence, the split and spot-checks images.",
      "Sadiq adds his first test; Wendy tests the live app on phones.",
      "Joseph finishes and hands in the M3 document.",
    ],
    doneWhen: "M3 is handed in and every M2 task is ticked.",
  },
  {
    goal: "Every claim is checked: notebooks reproduced, guidance checked, field check done, notebook 06 in.",
    steps: [
      "Roland reproduces notebooks 03–04 and writes a reproduction note.",
      "Gladys checks every guidance card against its source; Gladys and Sadiq do the field check.",
      "Joseph runs notebook 06 and rebuilds the tables; Wendy makes her interface improvement.",
      "Open your PRs: Sadiq reviews, a teammate merges.",
    ],
    doneWhen: "Every M3 task is ticked.",
  },
  {
    goal: "M4 (prototype and revision) is handed in by 8 Jan.",
    steps: [
      "Everyone merges at least one teammate's PR.",
      "Each owner writes their part of the M4 document; Joseph finalises and hands it in.",
    ],
    doneWhen: "M4 is handed in and every M4 task is ticked.",
  },
  {
    goal: "The report, slides and demo video are ready, and every member's row in doc 07 is written by them.",
    steps: [
      "Each owner rewrites their report sections in their own words and checks the numbers.",
      "Everyone writes their own contribution row and logs AI help.",
      "Everyone records their part of the demo; Wendy edits the video and makes the slides.",
      "Everyone reads the whole report once.",
    ],
    doneWhen: "Every M5 task is ticked.",
  },
  {
    goal: "Everything is submitted, and everyone defends their own part.",
    steps: [
      "Joseph builds and submits all eight files; Wendy uploads the video and slides.",
      "Everyone practises their viva option and does a mock viva.",
      "On the day, wake the live app early.",
    ],
    doneWhen: "Submitted, and everyone has done their viva.",
  },
];
