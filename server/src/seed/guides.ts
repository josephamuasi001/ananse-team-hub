/**
 * Step-by-step guides for every checklist task and milestone (ANANSE, built from scratch).
 * Text inside `backticks` is shown as code in the hub.
 *
 * Ground rules repeated in the guides (from the roadmap and the handbook):
 *  - everyone builds their own part in the team repo DCIT313-AI-ANANSE/ananse, with their own commits;
 *  - one branch per task, a pull request for every change, Sadiq reviews every PR, never merge your own;
 *  - numbers live in config.json, never in code; seed 42 everywhere;
 *  - the test set is frozen before final tuning and used once, after the model freeze (27 Dec);
 *  - no LLM in the agent, no invented advice, no pesticide names or doses, no personal data;
 *  - AI help is allowed but logged in ai_use_log.md (the handbook penalises undisclosed AI use and
 *    fabricated contributions).
 */
export interface Guide {
  steps: string[];
  doneWhen: string;
  tip?: string;
}

const g = (doneWhen: string, steps: string[], tip?: string): Guide => ({ steps, doneWhen, ...(tip ? { tip } : {}) });

const REPO = "https://github.com/DCIT313-AI-ANANSE/ananse";

/* ---------------------------------------------------------------- shared pieces */

/** Team rule: commits must be your own, and AI help is disclosed. */
const OWN_COMMITS = "**Make every commit yourself**, from your own GitHub account: type and run `git commit` and `git push` yourself. If an AI tool helped you (explaining an error, checking wording), that's allowed, but write it down in `ai_use_log.md`. Never paste in code or text you can't explain, and never let a tool commit, push or merge for you.";

const BRANCH = (name: string) => `Start from the latest main: \`git checkout main\`, \`git pull\`, then \`git checkout -b ${name}\`.`;

const PR_LINE = "Push your branch, open a pull request into `main`, and put `Done: <task code>` in the description (click the task's code on the hub to copy it). Ask Sadiq to review; a teammate merges. **Never merge your own PR.**";

const NO_HARDCODE = "No magic numbers in code: every cut-off, threshold and class name is read from `config.json`. Use seed 42 wherever there is randomness.";

const TEST_ONCE = "The test set (`split == \"test\"` in `data/splits.csv`) is **never** used for training, tuning or choosing the threshold. It is evaluated once, after the model is frozen.";

/** A report section: written by its owner, in their own words, with every number from a file. */
const SECTION = (sec: string, what: string[], sources: string): Guide => g(
  `${sec} is in \`docs/report.md\` in your own words, every number matches a file in \`results/\`, and the change is in a merged PR.`,
  [
    BRANCH("docs/report-<section>-<your-name>"),
    `Open \`docs/report.md\` (Joseph creates it with the 8 headings). Under ${sec}, cover:`,
    ...what.map(w => `• ${w}`),
    `Take every number from its file (${sources}); never type a number from memory. If a number is missing, ask its owner in the Chat.`,
    "Cite sources as (Author, year) and add them to the reference list. Only cite what you have actually opened.",
    OWN_COMMITS,
    PR_LINE,
  ],
  "You will be asked about this section at the viva. If you can't explain a sentence, rewrite it until you can.",
);

/** Practise explaining your part out loud. */
const PRACTISE = (what: string, points: string[]): Guide => g(
  `You can explain ${what} in about 2 minutes without notes, and answer “why?” about each step.`,
  [
    ...points,
    "Say it out loud to a teammate or record yourself on your phone. Time it: about 2 minutes.",
    "Ask the teammate to ask “why?” three times. Any answer you can't give, look up in the repo and practise again.",
  ],
  "The viva examines each member alone. The examiner may open your file and point at a line.",
);

/* ---------------------------------------------------------------- everyone */

const GUIDES: Record<string, Guide> = {
  "Link your Git email to your GitHub account": g("Your commits on GitHub show your photo and link to your profile. The hub ticks this itself after your first commit on main.", [
    "In a terminal run `git config --global user.email` to see which email your commits use.",
    "On GitHub go to **Settings → Emails** and check that exact email is listed and verified. If it isn't, add it and click the link in the verification email.",
    "Or make Git use your GitHub email: `git config --global user.email \"you@example.com\"` and `git config --global user.name \"Your Name\"`.",
    "After your first PR is merged, open it on GitHub: your photo and username should appear next to each commit.",
  ], "Commits made before the email is linked aren't credited to you, so do this first."),

  "Accept the repo invite, clone it and set up Python and Kaggle": g("You can pull and push the team repo, `python --version` shows 3.11, and you can open the team's Kaggle dataset.", [
    "Accept the invitation email from GitHub (or open https://github.com/DCIT313-AI-ANANSE/ananse/invitations).",
    `Clone it: \`git clone ${REPO}.git\` and \`cd ananse\`.`,
    "Install Python 3.11 (python.org). Make an environment: `py -3.11 -m venv .venv`, then `.venv\\Scripts\\Activate.ps1` (macOS/Linux: `source .venv/bin/activate`).",
    "If PowerShell blocks `Activate.ps1`, run once: `Set-ExecutionPolicy -Scope CurrentUser RemoteSigned`.",
    "Once Joseph has pushed `requirements.txt`: `pip install -r requirements.txt`.",
    "Make a free Kaggle account, verify your phone number (needed for the GPU), and ask Joseph to add you to the team's Kaggle dataset.",
    "Post “set up done” in the hub's Chat with the output of `python --version`.",
  ], "Stuck on an error? Paste the exact message in the Chat. Most set-up problems are a wrong Python version or an environment that isn't activated."),

  "Open your first code PR": g("Your first PR with code is open, says what it does and how to check it, and Sadiq has been asked to review it. The hub ticks this itself.", [
    BRANCH("<your-branch>") + " Use the branch name the roadmap gives your task (see “Branches” on your page).",
    OWN_COMMITS,
    "Commit in small, real steps with clear messages, e.g. `git commit -m \"Add brightness check to quality.py\"`.",
    "Before pushing, run `pytest` (once tests exist): every test must pass.",
    "Push: `git push -u origin <your-branch>`. On GitHub click **Compare & pull request** (base: `main`).",
    "In the description: what it adds, how to check it, and one line per task it finishes, e.g. `Done: SM-7KQ`.",
    "Ask Sadiq to review it and a teammate to merge it. **Never merge your own PR.**",
  ], "A PR counts as code when it changes files outside docs/, *.md and slides."),

  "Open your writing PR": g("Your PR with writing (docs/, the report, the datasheet…) is open and Sadiq has been asked to review it. The hub ticks this itself.", [
    BRANCH("docs/<task>-<your-name>"),
    OWN_COMMITS,
    "Change only writing files for your task (`docs/…`, `*.md`). Commit with clear messages, e.g. `git commit -m \"Draft report §2: related work\"`.",
    "Push and open the pull request on GitHub (base: `main`). Add `Done: <task code>` lines for the tasks it finishes.",
    "Ask Sadiq to review it and a teammate to merge it.",
  ], "A PR counts as writing only when every file it changes is under docs/, a *.md file or slides."),

  "Review and merge a teammate's PR": g("You reviewed a teammate's PR, left at least one real comment, and merged it after Sadiq approved. The hub ticks this itself.", [
    "On GitHub open **Pull requests** and pick one from a teammate that Sadiq has approved (or is reviewing).",
    "Read **Files changed** line by line. Pull it and run it: `git fetch`, `git checkout <their-branch>`, then `pytest`.",
    "Leave at least one real comment: a question, a clearer name, a missing check, a number that should come from `config.json`.",
    "When it's approved and the checks pass, click **Merge pull request**, then **Delete branch**.",
  ], "Never merge your own PR, and never merge one that breaks `pytest`."),

  "Review and merge a second teammate's PR": g("You reviewed and merged a PR from a second, different teammate. The hub ticks this itself.", [
    "Pick a PR from a **different** teammate than your first review.",
    "Read every changed line, run it locally, and check the numbers come from `config.json`.",
    "Comment, wait for the fix and Sadiq's approval, then merge and delete the branch.",
  ], "Reviewing different parts helps you answer viva questions about the whole system."),

  "Write your own row in the contribution log, and log any AI help you used": g("Your row in `docs/07_contribution_log.md` was written and committed by you, and `ai_use_log.md` lists any AI help you used.", [
    BRANCH("docs/contribution-<your-name>"),
    "Open `docs/07_contribution_log.md` and write **your own** row: what you built (files, PRs), what you wrote (report sections), and roughly how many hours.",
    "Link your PRs. Only claim work you did; the examiners check commits and PRs against the log.",
    "Open `ai_use_log.md` and add every time an AI tool helped you: the date, the tool, what you asked, what you used, and how you checked it.",
    OWN_COMMITS,
    PR_LINE,
  ], "The handbook penalises fabricated contributions and undisclosed AI use, so be exact."),

  "Read the whole report draft and send your corrections": g("You read the whole report once and posted (or committed) your corrections.", [
    "Pull main and open `docs/report.md` (or the PDF draft Joseph shares).",
    "Read it all, not just your section. Mark anything unclear, any number that doesn't match `results/`, and any claim without a source.",
    "Post your corrections in the Chat (section and sentence), or fix small typos in a `docs/` PR.",
  ], "Every member may be asked about any part of the report at the viva."),

  "Record your part of the demo video": g("Your clip (about 1 minute, your voice, your part on screen) is with Wendy.", [
    "Agree with Wendy which part you show: Joseph the decision and the log, Roland the model, Gladys the data and a guidance card, Sadiq the quality gate and the tests, Wendy the app.",
    "Write 4–5 short sentences you will say. Use your own words.",
    "Record your screen with your voice (Windows: **Win + G** or Clipchamp). Show the real thing running, not slides.",
    "Send the file to Wendy by the date she asks for.",
  ], "The video must show a normal case, an edge case and a failure case (handbook)."),

  "Do a mock viva with a teammate": g("You answered viva questions for 10 minutes with a teammate asking, and fixed the answers you got wrong.", [
    "Pair up. Each of you asks the other for 10 minutes.",
    "Questions to use: explain your part; walk through one function line by line; why this threshold; what happens with a blurry photo; one failure and why it happened; what you would do with more time.",
    "Write down the questions you struggled with and look them up in the repo afterwards.",
  ]),

  "Defend your part at the viva": g("You defended your part at the viva.", [
    "Before the day: pull main, run the app once, and open your files so you can show them.",
    "Bring your student ID. Be on time.",
    "Answer about your part in your own words; when you don't know, say what you would check.",
  ], "Every member is examined alone, so know your own part best and the whole loop well enough to explain it."),

  /* ---------------------------------------------------------------- Joseph */

  "Create the repo's folder structure, README and requirements.txt": g("The repo on main has the agreed folders, a README that says how to run it, and a `requirements.txt` that installs.", [
    BRANCH("setup-repo"),
    "Make the folders (an empty folder needs a `.gitkeep`): `ananse/`, `notebooks/`, `data/`, `models/`, `results/`, `tests/`, `docs/`, `logs/`.",
    "Add `ananse/__init__.py` so the package imports.",
    "Write `requirements.txt` with the run-time libraries: `numpy`, `pillow`, `opencv-python-headless`, `gradio`, `pytest`, `pandas`. TensorFlow goes in a separate `requirements-train.txt` (training is on Kaggle).",
    "Write a short README: what ANANSE is (one paragraph), how to set up, how to run `pytest` and `python app.py`, and who builds what.",
    "Add a `.gitignore`: `.venv/`, `__pycache__/`, raw images, `*.h5` checkpoints, `logs/*.csv`.",
    OWN_COMMITS,
    PR_LINE,
    "Repo **Settings → Branches**: protect `main` so changes go through PRs with one approving review.",
  ], "Keep big files out of Git: images stay on Kaggle; only splits.csv and the final small .tflite model are committed."),

  "Set up the team chat, a shared Kaggle dataset and the Sunday check-in": g("Everyone is in the chat, can open the Kaggle dataset, and the Sunday check-in is on the hub's Meetings page.", [
    "Use the hub's Chat for the team (and the WhatsApp group for quick pings). Post the ground rules there and pin them.",
    "On Kaggle create a private dataset for the team's cleaned images and add every member as a collaborator.",
    "On the hub's **Meetings** page add the weekly Sunday check-in (15 minutes: done, next, blocked).",
    "Post the hub link and ask everyone to register with their student ID.",
  ]),

  "Confirm the team ID (G##) and the submission dates with the lecturer": g("The team ID and the dates are confirmed in writing and posted in the Chat.", [
    "Email or message the lecturer for the team ID (G##) and to confirm M3 (17 Dec), M4 (8 Jan) and the final package and viva (14–15 Jan).",
    "Ask how files are submitted (portal, email, naming) and whether there is a page limit or template.",
    "Post the answers in the Chat and update the hub's deadline events if anything changed.",
  ]),

  "Write config.json: cut-offs, threshold, class names and seed 42": g("`config.json` is on main with every number the code needs, and code reads it instead of hard-coding.", [
    BRANCH("config"),
    "Create `config.json` with: `seed` (42), `image_size` (224), `class_names` (the 12 classes, cassava ones first, in the order the model outputs them), `crop_of_class`, `blur_min`, `brightness_min`, `brightness_max`, `threshold`, `temperature`.",
    "Put placeholder values for numbers not chosen yet (e.g. `threshold` 0.7, `temperature` 1.0) and note in the PR that Sadiq and Wendy will replace them with tuned values.",
    "Write a tiny loader in `ananse/config.py`: `load_config(path=\"config.json\")` returns the dict.",
    NO_HARDCODE,
    PR_LINE,
  ], "One file for every number makes the viva question “where does 0.7 come from?” easy to answer."),

  "Write the Action class and a decide() skeleton in ananse/agent.py": g("`ananse/agent.py` has the Action type and a `decide()` that returns a valid Action, and teammates can import it.", [
    BRANCH("agent-logic"),
    "Define the result type, e.g. a dataclass `Action` with `kind` (`\"DIAGNOSE\"`, `\"RETAKE\"` or `\"REFER\"`), `label`, `confidence`, `reason`.",
    "Write `decide(quality_ok, probs, crop, cfg)` with a docstring saying what goes in and what comes out. For now it can return REFER for everything.",
    "Agree the inputs with Sadiq (quality result) and Roland (probabilities) in the Chat, so all three parts fit.",
    OWN_COMMITS,
    PR_LINE,
  ], "A skeleton early lets Wendy and Sadiq build against it before the model exists."),

  "Write the M3 document: data, split, baseline, 5 logged failures": g("`docs/M3_baseline_and_test_set.md` covers the data, the split, the baseline and 5 logged failures, with numbers from `results/`.", [
    BRANCH("docs/m3"),
    "Sections: the data (from Gladys: source, licence, class counts, duplicates removed); the split (70/15/15, stratified, seed 42, test list frozen); the baseline (from Roland: model, val accuracy and macro-F1); 5 failures (image, true class, predicted class, a short reason).",
    "Ask each owner for their part in the Chat; you put it together and check the numbers against their files.",
    "State the research question and the targets from the pitch (macro-F1 ≥ 0.85, precision ≥ 0.90 on diagnoses).",
    PR_LINE,
  ], "M3 is a progress check: honest numbers beat good-looking ones."),

  "Hand in M3: baseline and test set (17 Dec)": g("M3 is submitted by 23:59 on 17 Dec and the receipt is posted in the Chat.", [
    "Export the M3 document to PDF and check names, student IDs and the team ID on the cover.",
    "Submit it the way the lecturer asked, before 23:59 on Thu 17 Dec.",
    "Post the confirmation in the Chat.",
  ]),

  "Crop mask: zero the other crop's classes and renormalise": g("Given probabilities for 12 classes and a crop, the function keeps only that crop's classes and they sum to 1. Tests pass.", [
    BRANCH("agent-logic"),
    "The farmer picks the crop in the app, so a cassava photo should never be diagnosed as a maize disease.",
    "Write `mask_crop(probs, crop, cfg)`: set the other crop's classes to 0 (use `crop_of_class` from `config.json`), then divide by the new sum so they add up to 1.",
    "Handle the edge case where the sum is 0 (return the probabilities unchanged and let decide() refer).",
    "Add a test: masked probabilities sum to 1 and the other crop's entries are 0.",
    PR_LINE,
  ]),

  "Decision function: RETAKE, DIAGNOSE or REFER, passing Sadiq's tests": g("`decide()` implements the rule and every test in `tests/test_decision.py` passes.", [
    BRANCH("agent-logic"),
    "The rule, in order: if the photo fails the quality gate → **RETAKE** (with the reason: blurry, too dark, too bright). Otherwise mask to the crop, and if the top probability ≥ `threshold` → **DIAGNOSE** that class. Otherwise → **REFER** to an extension officer.",
    "Read `threshold` from `config.json`; never type the number.",
    "Run Sadiq's tests: `pytest tests/test_decision.py -v`. Fix the code, not the tests. If you think a test is wrong, discuss it with Sadiq.",
    "No LLM and no randomness: the same input always gives the same action.",
    PR_LINE,
  ], "At the viva you will be asked to walk through decide() line by line."),

  "Case logger: one row per case in logs/cases.csv, no personal data": g("Every call through the agent appends one row to `logs/cases.csv`, with no name, phone number, location or image stored.", [
    BRANCH("case-logger"),
    "Write `ananse/logger.py` with `log_case(...)`: append a row with a timestamp, a random case id, crop, quality result, top class, confidence, action, and the model version.",
    "Write the header only when the file is new; use Python's `csv` module.",
    "**No personal data**: don't store the photo, the user's name, phone number or GPS.",
    "Add a test that logs two cases into a temporary file and reads back two rows.",
    PR_LINE,
  ], "The log is the “L” in the agent loop (input → decision → action → log)."),

  "Write report §1: problem and beneficiaries": SECTION("§1 Problem and beneficiaries", [
    "the problem in Ghana (cassava and maize leaf diseases, few extension officers per farmer), with sources;",
    "who benefits and how they would use ANANSE;",
    "the research question and the targets (macro-F1 ≥ 0.85, precision ≥ 0.90 on diagnoses, referral rate reported, under 2 s per image).",
  ], "the pitch and the sources Gladys collected"),

  "Wire the real model and agent into the app (with Wendy)": g("`python app.py` runs a real photo through quality → model → decide() → log and shows the right card.", [
    "Sit together with Wendy (in person or in a hub meeting) and work on one branch: `integrate`.",
    "In `app.py`, replace the fake predictor with Wendy's `predict(image, crop)` from `ananse/pipeline.py` (fake mode off). The app only shows what `predict()` returns; the pipeline does quality, the model, `decide()` and the log.",
    "Try one photo of each kind: a clear leaf, a blurry photo, a non-leaf. Check `logs/cases.csv` gets a row each time.",
    "Run `pytest`; everything must still pass.",
    "Both of you commit your own parts of the change from your own accounts.",
    PR_LINE,
  ]),

  "Write report §3: agent design (PEAS, decision rule, actions)": SECTION("§3 Agent design", [
    "PEAS: performance (macro-F1, precision on diagnoses, referral rate), environment (phone photos of leaves on farms), actuators (the three cards), sensors (the camera and the crop choice);",
    "the agent loop: input → quality gate → model → decide() → action → log, with the diagram;",
    "the decision rule and why each action exists (RETAKE fixes bad photos, REFER avoids confident wrong advice).",
  ], "`config.json`, `ananse/agent.py`"),

  "Write the M4 document: prototype, tests, comparison, open problems": g("`docs/M4_prototype_and_revision.md` shows the working prototype, the tests, the baseline-vs-improved comparison and the open problems.", [
    BRANCH("docs/m4"),
    "Sections: what works now (screenshots from Wendy), the tests (from Sadiq: how many, what they check), the comparison (baseline vs fine-tuned + calibrated, same split, from Roland and Wendy), what changed since M3, open problems.",
    "Every number from a file in `results/`. Credit each part to the member who built it.",
    PR_LINE,
  ]),

  "Hand in M4: prototype and revision (8 Jan)": g("M4 is submitted by 23:59 on 8 Jan and the receipt is posted in the Chat.", [
    "Export the M4 document to PDF; check the cover and the live link.",
    "Submit before 23:59 on Fri 8 Jan.",
    "Post the confirmation in the Chat.",
  ]),

  "Draft the full report: every section in, numbers checked": g("`docs/report.md` has all 8 sections, figures and references, and every number matches `results/`.", [
    "Create `docs/report.md` early with the 8 headings and who writes each: §1 Joseph, §2 Gladys, §3 Joseph, §4 Roland, §5 Wendy, §6 Sadiq, §7 Gladys, §8 Joseph.",
    "Chase sections in the Sunday check-in; merge each section's PR as it comes in.",
    "Do one pass for consistency: the same class names, the same numbers, the same terms everywhere.",
    "Check the length (10–14 pages) and that names and student IDs are on the cover.",
  ], "Don't rewrite teammates' sections yourself: send them comments so the words stay theirs."),

  "Write report §8: conclusion, the answer to the research question": SECTION("§8 Conclusion", [
    "the answer to the research question, with the test numbers against the targets (met or not);",
    "what the field check showed about real phone photos;",
    "what you would do next with more time and data.",
  ], "`results/` from Sadiq's evaluation and the field check"),

  "Final report edit with everyone, then export the PDF": g("The final report PDF is exported, 10–14 pages, and everyone has seen it.", [
    "Book a hub meeting with everyone and read the report together, one section each.",
    "Fix the last issues in PRs, then export to PDF (pandoc or Word).",
    "Check: page count, figures readable, references complete, names and IDs on the cover.",
  ]),

  "Submit every file before the deadline": g("All eight handbook files are submitted before the deadline and the receipt is in the Chat.", [
    "Collect: 01 report, 02 source code (repo link or zip), 03 experiment artefacts, 04 datasheet, 05 system card, 06 demo video, 07 contribution and AI-use log, 08 research summary.",
    "Name them the way the lecturer asked, with the team ID.",
    "Submit a day early if you can. Post the receipt in the Chat.",
  ]),

  "Practise explaining decide() and one real result out loud": PRACTISE("decide() and one real result", [
    "Open `ananse/agent.py` and explain each line: the quality check, the crop mask, the threshold, the three actions.",
    "Pick one real case from `logs/cases.csv` or the evaluation and explain why the agent chose that action.",
  ]),

  /* ---------------------------------------------------------------- Roland */

  "Pair with Gladys on duplicates and the split": g("You and Gladys agree how duplicates are removed and the split is made, and you know where `data/splits.csv` is.", [
    "Meet Gladys (in person or a hub meeting) while she runs notebook 01.",
    "Check together: duplicates are removed **before** the split, the split is stratified by class with seed 42, and no image is in two splits.",
    "Agree how your notebooks will read the data: the Kaggle dataset path plus `data/splits.csv` (columns such as `path`, `label`, `split`).",
  ], "If near-duplicates land in train and test, the test score is inflated. That's the main leakage risk."),

  "Baseline: frozen MobileNetV2 + a new 12-class head (notebook 02)": g("`notebooks/02_baseline.ipynb` trains a frozen MobileNetV2 with a new 12-class head on the train split and is committed with its outputs.", [
    BRANCH("baseline"),
    "On Kaggle, create a notebook with the GPU on and add the team dataset.",
    "Load the train and validation rows of `data/splits.csv`. Never load the test rows.",
    "Build: `MobileNetV2(include_top=False, weights=\"imagenet\", input_shape=(224,224,3))`, set `trainable = False`, then global average pooling, dropout, and a `Dense(12, activation=\"softmax\")`.",
    "Use the MobileNetV2 `preprocess_input`; set seed 42 (`tf.keras.utils.set_random_seed(42)`).",
    "Train for a few epochs with early stopping on validation loss. Save the model and the history.",
    "Download the notebook (with outputs) and commit it to `notebooks/` from your account.",
    PR_LINE,
  ], "The baseline should be simple and fair: the same split and image size as the improved model."),

  "Record the baseline's validation accuracy and macro-F1": g("`results/baseline_val.json` (or a table in `results/`) holds the baseline's val accuracy and macro-F1, and the notebook prints them.", [
    "Predict on the validation split, then use `sklearn.metrics`: `accuracy_score` and `f1_score(..., average=\"macro\")`.",
    "Save them to `results/baseline_val.json` with the date and the notebook name.",
    "Post the two numbers in the Chat for Joseph's M3 document.",
  ], "Macro-F1 treats every class equally, so a rare disease counts as much as a common one."),

  "Log 5 baseline failures from the validation set for M3": g("`results/baseline_failures.md` lists 5 validation images the baseline got wrong, each with true class, predicted class, confidence and a short reason.", [
    "Find validation images where the prediction is wrong; pick 5 different kinds (e.g. two similar diseases, a dark photo, a leaf with two problems).",
    "For each, write: file name, true class, predicted class, confidence, and your guess why.",
    "Include small thumbnails if you can. Commit to `results/`.",
  ], "These are the handbook's “≥ 5 real failures”, so they must be real cases, not invented."),

  "Fine-tune the top layers with augmentation and class weights (notebook 03)": g("`notebooks/03_finetune.ipynb` fine-tunes the top layers, beats the baseline's val macro-F1, and is committed with outputs.", [
    BRANCH("finetune"),
    "Start from the baseline. Add augmentation layers (random flip, rotation, zoom, brightness).",
    "Compute class weights from the train counts (`sklearn.utils.class_weight.compute_class_weight`) so rare classes count.",
    "Unfreeze the top part of MobileNetV2 (e.g. the last 30–40 layers), keep BatchNorm layers frozen, and train with a low learning rate (e.g. 1e-5).",
    "Choose the best epoch on **validation** macro-F1 only. " + TEST_ONCE,
    "Save the best model and commit the notebook with outputs.",
    PR_LINE,
  ]),

  "Keep a table of every training run: name, settings, val macro-F1": g("`results/training_runs.md` lists every run, including the bad ones, with its settings and val macro-F1.", [
    "Make a table: run name, date, notebook, what changed (layers unfrozen, learning rate, augmentation, epochs), val accuracy, val macro-F1, notes.",
    "Add a row after every run, even failed ones. Don't delete rows.",
    "Commit it in its own PR (a `*.md` file counts as writing).",
  ], "The examiners like to see the runs you tried, not just the winner. It also answers “why these settings?”."),

  "Temperature scaling and threshold sweep on the validation set (notebook 04)": g("`notebooks/04_threshold.ipynb` finds the temperature T and the threshold on validation data, and the chosen values are in `config.json`.", [
    BRANCH("calibration"),
    "Start from Roland's fine-tuned model (notebook 03). Ask him in the Chat which saved model file is the final one.",
    "Get the model's logits on the validation set. Find the single number T that minimises the negative log-likelihood of `softmax(logits / T)` (try a grid, e.g. 0.5 to 3.0).",
    "With calibrated probabilities, sweep the threshold from 0.30 to 0.95: for each, compute coverage (share diagnosed) and precision on the diagnosed cases.",
    "Pick the lowest threshold where precision ≥ 0.90 (the pitch's target). Plot the precision–coverage curve and save it to `results/`.",
    "Put `temperature` and `threshold` in `config.json`. " + TEST_ONCE,
    PR_LINE,
  ], "Calibration makes “0.9 confident” mean right about 90% of the time, which is what the threshold relies on."),

  "Export to TFLite, check it matches Keras and time it on CPU": g("`models/ananse.tflite` is committed, its predictions match Keras on validation images, and the CPU time per image is recorded.", [
    BRANCH("calibration"),
    "Convert: `tf.lite.TFLiteConverter.from_keras_model(model)` and write the `.tflite` file (try default optimisation for a smaller file).",
    "Load it with `tf.lite.Interpreter`, run 100 validation images, and check the top class matches Keras on almost all of them.",
    "Time it on a laptop CPU (no GPU): average milliseconds per image. Target: under 2 s per image including the quality check.",
    "Loading the `.tflite` file inside the app is your next task (`ananse/runtime.py`): there, apply the temperature from `config.json` to the outputs.",
    "Save the match rate and timing in `results/`. Commit the `.tflite` file (it is small).",
    "Send Roland the match rate, the file size and the CPU time: he reports them in §4.",
    PR_LINE,
  ]),

  "Freeze the model: tag model-v1.0 by 27 Dec": g("Tag `model-v1.0` exists on GitHub, pointing at the commit with the final model and config.json.", [
    "Make sure the final `.tflite`, `config.json` (temperature, threshold) and notebooks 02–04 are merged into main. Notebook 04 and the `.tflite` are Wendy's: check with her first.",
    "Pull main, then: `git tag -a model-v1.0 -m \"Frozen model for the final evaluation\"` and `git push origin model-v1.0`.",
    "Post in the Chat: the model is frozen, no more training or tuning.",
    "Only now may the test set be used, once, with Sadiq.",
  ], "Freezing before the test run is what makes the test score honest."),

  "Run the final test-set evaluation once (with Sadiq)": g("The frozen model has been run once on the test split, together with Sadiq, and the outputs are saved in `results/`.", [
    "Do it together (in person or a hub meeting), after tag `model-v1.0`.",
    "Check out the tag: `git checkout model-v1.0`. Run Sadiq's evaluation notebook on the test rows of `data/splits.csv`.",
    "Save the raw predictions (`results/test_predictions.csv`) and the metrics. Don't change anything afterwards and don't run it again with new settings.",
    "If something is clearly broken (a bug, not a low score), write down what happened before fixing and re-running, and say so in the report.",
  ], "The test set is used once. A second, better-looking run after changes is not an honest test score."),

  "Write report §4: model, training runs, calibration, threshold": SECTION("§4 Model", [
    "the baseline and the fine-tuned model (MobileNetV2, what was frozen, augmentation, class weights);",
    "the training-runs table (summarised) and why you chose the final settings;",
    "temperature scaling (the value of T) and how the threshold was chosen on validation data (the precision–coverage curve);",
    "the TFLite size and CPU time.",
  ], "`results/training_runs.md`, `results/`, `config.json`; T, the threshold and the TFLite numbers come from Wendy's notebook 04 and export"),

  "Practise explaining training, calibration and the threshold out loud": PRACTISE("training, calibration and the threshold", [
    "Explain transfer learning: why start from ImageNet weights, what was frozen and what was fine-tuned.",
    "Explain temperature scaling in one sentence, and how the threshold trades precision against coverage.",
    "Explain why the test set was used only once, after the freeze.",
  ]),

  /* ---------------------------------------------------------------- Gladys */

  "Download CCMT raw images and record the licence in data/LICENCE.txt": g("The CCMT raw images are on the team's Kaggle dataset and `data/LICENCE.txt` names the source, the licence and the citation.", [
    BRANCH("data-prep"),
    "Find the CCMT dataset (crop pests and diseases from Ghana: cassava, cashew, maize, tomato). Use the **raw** images, not the augmented set.",
    "Read its licence and how it asks to be cited.",
    "Upload the raw cassava and maize folders to the team's Kaggle dataset (images stay out of Git).",
    "Write `data/LICENCE.txt`: dataset name, authors, year, link, licence, the full citation, and the date you downloaded it.",
    PR_LINE,
  ], "Provenance and permission are a handbook requirement (ethics), and the datasheet needs them."),

  "Keep cassava and maize only, mapped to the 12 classes, with a class-count table": g("Notebook 01 keeps only cassava and maize images, maps them to the 12 class names in `config.json`, and saves a class-count table to `results/`.", [
    "Start `notebooks/01_data_prep.ipynb` (Kaggle or your laptop).",
    "List every image with its folder, keep only the cassava and maize folders, and map each folder to one of the 12 class names (agree the names with Joseph for `config.json`).",
    "Drop files that don't open (use Pillow) and record how many you dropped.",
    "Count images per class and save `results/class_counts.csv`. Note the smallest classes: Roland needs this for class weights.",
    OWN_COMMITS,
    PR_LINE,
  ]),

  "Remove near-duplicates with a perceptual hash": g("Near-duplicate images are removed before the split, and the notebook records how many were removed.", [
    "Install `imagehash`. For each image compute `imagehash.phash(Image.open(path))`.",
    "Treat two images as duplicates when their hashes differ by a small distance (e.g. ≤ 4). Keep one of each group.",
    "Look at 10 groups by eye to check the distance is sensible (not merging different leaves).",
    "Record: images before, duplicate groups found, images removed, images after.",
    PR_LINE,
  ], "Duplicates must go before the split, or the same leaf ends up in train and test."),

  "Make the stratified 70/15/15 split and commit data/splits.csv": g("`data/splits.csv` is on main with one row per image (path, label, crop, split) and the class proportions are about the same in each split.", [
    "Use `sklearn.model_selection.train_test_split` twice with `stratify=label` and `random_state=42`: first 70% train vs 30%, then the 30% into 15% validation and 15% test.",
    "Write `data/splits.csv` with columns such as `path`, `label`, `crop`, `split`.",
    "Print a table of counts per class per split and save it to `results/split_counts.csv`.",
    "Commit the CSV (not the images).",
    PR_LINE,
  ]),

  "Check no image is in two splits, then freeze the test case list": g("A check in the notebook (or a test) shows no path or hash appears in two splits, and the test list is frozen for M3.", [
    "Check paths: each path appears exactly once in `data/splits.csv`.",
    "Check hashes: no perceptual hash from the test split is within the duplicate distance of a train image.",
    "Add a small test with Sadiq, e.g. `tests/test_splits.py`, that fails if a path is in two splits.",
    "Announce in the Chat: the test list is frozen. From now on nobody changes `data/splits.csv`.",
  ], "This is the handbook's “test set frozen before final tuning”."),

  "Spot-check 20 random images per class": g("You looked at 20 random images per class and wrote down any that look mislabelled or unusable.", [
    "In the notebook, sample 20 random images per class (seed 42) and show them in a grid.",
    "For each class note: images that look like a different class, not a leaf, or too blurry to judge.",
    "Save your notes to `results/spot_check.md` and tell Roland about any class that looks noisy.",
  ], "Label noise is a real limitation worth one honest sentence in the datasheet and §7."),

  "Write the 12 guidance cards in guidance.json, every card cited": g("`guidance.json` has one card per class (12), each with plain-language advice and a source, and none names a pesticide or a dose.", [
    BRANCH("guidance-cards"),
    "For each class find published advice: national extension materials, CABI PlantwisePlus, IITA, FAO or university extension guides.",
    "Write each card in plain words: what it is, what the farmer should do (cultural practices: remove infected plants, clean cuttings, rotate crops…), and “confirm with an extension officer”.",
    "Give every card a `source` (author or organisation, year, title, link).",
    "**No pesticide names or doses** and nothing that isn't in the source.",
    "Healthy classes get a card too (e.g. “no disease seen; keep monitoring”).",
    PR_LINE,
  ], "Wrong advice can hurt a farmer's harvest. If you can't find a source, say so rather than guess."),

  "Write the datasheet: origin, licence, cleaning, split, limits": g("`docs/04_data_datasheet.md` answers where the data came from, its licence, how it was cleaned and split, and its limits.", [
    BRANCH("docs/datasheet-gladys"),
    "Sections: motivation, composition (classes and counts), collection (who took the photos, where, when), licence and citation, cleaning (dropped files, duplicates), the split, known limits (one region, lab-like backgrounds, label noise), and intended use.",
    "Every number from `results/class_counts.csv`, `results/split_counts.csv` and the duplicate counts.",
    PR_LINE,
  ]),

  "Write report §2: related work and the dataset": SECTION("§2 Related work and the dataset", [
    "at least 5 sources, at least 3 of them papers: plant disease classification, the CCMT dataset paper, transfer learning with MobileNet, calibration or abstention;",
    "how ANANSE differs (real Ghana photos, a quality gate, refusing when unsure);",
    "the dataset in short (the full detail is in the datasheet).",
  ], "your datasheet and `results/class_counts.csv`"),

  "Check every guidance card against its source, with Joseph": g("Each of the 12 cards has been read against its source by you and Joseph, and any fixes are merged.", [
    "Sit with Joseph. For each card, open the source and read them side by side.",
    "Check: every sentence is supported, no pesticide names or doses, “confirm with an extension officer” is there, the citation is complete.",
    "Fix problems in a PR and note in `results/guidance_check.md` that all 12 were checked, by whom and when.",
  ]),

  "Take 30–50 field-check photos of leaves (with Sadiq)": g("30–50 of the team's own phone photos of cassava and maize leaves are in the team's shared folder, with no faces, people or locations.", [
    "Plan with Sadiq: a mix of healthy and sick leaves of both crops, some good photos and some deliberately bad (blurry, dark) ones.",
    "Take the photos with normal phones (a farm, a market, a garden). Turn off location tagging. No people in the frame.",
    "Name files with the crop and what you think it shows, e.g. `cassava_healthy_07.jpg`, and note any you are unsure of.",
    "Upload them to the team's shared folder (not Git) and tell Sadiq they are ready.",
  ], "Never ask for or record the owner's name, phone or farm location."),

  "Error analysis: which classes get confused and why, with example images": g("`results/error_analysis.md` names the most confused class pairs, shows example images, and gives a reason for each.", [
    "Start from Sadiq's test confusion matrix and the field-check results.",
    "List the top confused pairs (true → predicted, how many).",
    "For each pair, look at 2–3 example images and write why it happens: similar symptoms, early stage, two diseases at once, background, lighting.",
    "Include at least 5 real failures, each with its image, the action ANANSE took, and whether REFER caught it.",
    PR_LINE,
  ]),

  "Write report §7: error analysis, limitations, safety and ethics": SECTION("§7 Error analysis, limitations, safety and ethics", [
    "the error analysis (summarised) with example failures;",
    "limitations: one dataset and region, photo conditions, crops covered, what the field check showed;",
    "safety: the threshold and REFER, no pesticide advice, every diagnosis says to confirm with an officer;",
    "ethics: data licence, no personal data, AI-use disclosure.",
  ], "`results/error_analysis.md`, the datasheet, the field check"),

  "Practise explaining the data pipeline and one failure out loud": PRACTISE("the data pipeline and one failure", [
    "Explain the pipeline: raw CCMT → cassava and maize → duplicates removed → stratified 70/15/15 split → frozen test list.",
    "Explain why duplicates must go before the split.",
    "Show one real failure image and explain why the model got it wrong.",
  ]),

  /* ------------------------------------------------- Joseph: the app screens and cards */

  "Wireframe the 3 screens: input, diagnosis, retake or refer": g("`docs/wireframes.md` (or images in `docs/`) shows the input screen and the result screens, agreed by the team.", [
    "Sketch on paper or in Figma/Excalidraw: (1) input: pick crop, take or upload photo; (2) the DIAGNOSE card; (3) the RETAKE card with a tip, and the REFER card.",
    "Keep it simple for a farmer's phone: big buttons, short sentences, one action per screen.",
    "Commit the images to `docs/` with a short note and share them in the Chat for comments.",
    PR_LINE,
  ]),

  "Gradio app skeleton with a fake predictor (app.py)": g("`python app.py` opens a Gradio page where you pick a crop, upload a photo and get a result from a fake predictor.", [
    BRANCH("app-skeleton"),
    "Install Gradio and make `app.py` with a `gr.Blocks` layout: a crop radio (cassava/maize), an image input, a button and an output area.",
    "Call Wendy's `predict(image, crop)` in fake mode (`config.json` → `\"fake_predict\": true`). Until her skeleton is merged, write a tiny `fake_predict()` that returns the same fields she agreed in the pipeline contract.",
    "Run `python app.py` and open http://127.0.0.1:7860.",
    OWN_COMMITS,
    PR_LINE,
  ], "The fake predictor means nobody waits for the model: you build the UI in parallel."),

  "Show all three card types from the fake predictor": g("The app can show a DIAGNOSE, a RETAKE and a REFER card (choose which in fake mode).", [
    "Make the fake predictor return each action in turn (or based on the file name) so you can see all three. Use the fields from Wendy's pipeline contract, so the real data drops straight in.",
    "Build each card's layout following the wireframes.",
    "Take a quick screenshot of each and post them in the Chat.",
    PR_LINE,
  ]),

  "Result cards in plain words: diagnosis, retake tip, referral": g("The three cards read in plain words, the DIAGNOSE card uses the text from `guidance.json`, and every diagnosis says to confirm with an officer.", [
    BRANCH("result-cards"),
    "Put the card text in `ananse/cards.py`: a function per action that takes what Wendy's `predict()` returns and gives back the text or HTML.",
    "DIAGNOSE: the disease name, the guidance card from `guidance.json` and its source, and “confirm with an extension officer”.",
    "RETAKE: the reason (blurry, too dark, too bright) and one tip (hold still, move to daylight, fill the frame with one leaf).",
    "REFER: say ANANSE isn't sure, and how to reach an extension officer.",
    "Read the cards to someone who isn't in the course: can they tell what to do?",
    PR_LINE,
  ]),

  "Show confidence as High / Medium, never a raw number": g("The cards show “High” or “Medium” confidence (cut-offs from `config.json`) and no percentages.", [
    "Add a confidence band to `config.json` (e.g. `confidence_high`); anything diagnosed below it is Medium.",
    "Map the confidence to a word in `ananse/cards.py`; never show 0.87 or 87%.",
    "Add a test with Sadiq that a high and a medium value give the right word.",
    PR_LINE,
  ], "A raw number looks more precise than it is; a word is easier for a farmer to act on."),

  "Wire the real model and agent into the app (with Joseph)": g("`python app.py` runs a real photo through quality → model → decide() → log and shows the right card.", [
    "Sit together with Joseph (in person or in a hub meeting) and work on one branch: `integrate`.",
    "Turn fake mode off in `config.json` and check `predict()` uses the real parts: Sadiq's quality check, Roland's TFLite model, Joseph's `decide()` and `log_case()`. Joseph points `app.py` at your `predict()`. Keep the fake mode flag for demos without the model.",
    "Try a clear leaf, a blurry photo and a non-leaf; check the card and the log row for each.",
    "Run `pytest`. Both of you commit your own parts from your own accounts.",
    PR_LINE,
  ]),

  /* ------------------------------------------------- Wendy: the pipeline behind the app */

  "Write the pipeline contract: what predict() takes and returns": g("`docs/pipeline.md` says what `predict(image, crop)` takes and returns for each action, and Joseph, Sadiq and Roland have agreed it in the Chat.", [
    BRANCH("docs/pipeline-contract"),
    "In: the photo (a PIL image or a numpy array) and the crop (`\"cassava\"` or `\"maize\"`).",
    "Out: one dict, e.g. `{action, label, confidence, reason, guidance, case_id}`. Write what each field holds for DIAGNOSE, RETAKE and REFER (RETAKE has a `reason` but no `label`).",
    "List what you call and from whom: Sadiq's `check_quality()`, Roland's model file in `models/`, Joseph's `decide()` and `log_case()`. Agree the names with each of them in the Chat.",
    "Say what happens on bad input (not an image, an unknown crop): a clear error, never a crash.",
    PR_LINE,
  ], "Agreeing the shape first lets Joseph build the screens and you build the pipeline at the same time."),

  "Pipeline skeleton: predict(image, crop) in ananse/pipeline.py with a fake mode": g("`from ananse.pipeline import predict` works, and in fake mode it returns a valid result for each action.", [
    BRANCH("pipeline"),
    "Create `ananse/pipeline.py` with `predict(image, crop, cfg)` and a docstring that matches the contract.",
    "Add `\"fake_predict\": true` to `config.json`. In fake mode return a made-up DIAGNOSE, RETAKE or REFER (e.g. by the image's size or a counter) in exactly the agreed shape.",
    "Tell Joseph in the Chat when it's merged, so `app.py` can call it.",
    NO_HARDCODE,
    OWN_COMMITS,
    PR_LINE,
  ], "The fake mode means nobody waits for the model: Joseph builds the screens against it today."),

  "Card data for all three actions: predict() returns what the app shows": g("For each action, `predict()` returns everything the card needs, and the guidance comes from `guidance.json`.", [
    "DIAGNOSE: look up the label in Gladys's `guidance.json` and return its text and source with the result.",
    "RETAKE: return the reason from the quality check (`blurry`, `too_dark`, `too_bright`) so Joseph's card can show the right tip.",
    "REFER: return the top guess and its confidence for the log, but mark it as not a diagnosis.",
    "Return the raw confidence; Joseph's `cards.py` turns it into High or Medium. Never format text for the screen in the pipeline.",
    PR_LINE,
  ]),

  "Load the TFLite model once at start-up (ananse/runtime.py)": g("`ananse/runtime.py` loads the `.tflite` file you exported once and `run(image)` returns the 12 class probabilities, matching Keras on a few test photos.", [
    BRANCH("model-runtime"),
    "Use the small runtime: `pip install tflite-runtime` (or `ai-edge-litert`); fall back to `tf.lite.Interpreter` locally if needed. Add it to `requirements.txt`.",
    "Load the model once (module level or a cached function), call `allocate_tensors()`, and keep the input and output details.",
    "Preprocess exactly like Roland's training: same size (224×224), same scaling. Ask Roland for his preprocessing function and reuse it rather than rewriting it.",
    "Apply the temperature from `config.json` to the outputs before the softmax, as in notebook 04.",
    "Check: on 5 validation photos your probabilities match the Keras model (with the same temperature) to about 3 decimal places.",
    NO_HARDCODE,
    OWN_COMMITS,
    PR_LINE,
  ], "Loading the model on every request is the most common reason a demo app is slow."),

  "Chain quality → model → decide() → log in predict()": g("With fake mode off, `predict()` runs a real photo through the quality gate, the model, `decide()` and the logger, and returns the agreed result.", [
    "Order: Sadiq's quality check first. If it fails, return RETAKE and **don't run the model**.",
    "Otherwise run the model (`runtime.run`), pass the probabilities and crop to Joseph's `decide()`, then add the card data.",
    "Call `log_case()` once per photo, whatever the action. No personal data: no names, no photo file, no location.",
    "Catch errors in one place and return a clear message (e.g. REFER with a reason) instead of crashing the app.",
    OWN_COMMITS,
    PR_LINE,
  ]),

  "Tests for predict(): a clear leaf, a blurry photo, a non-leaf and bad input": g("`pytest tests/test_pipeline.py` passes and covers all three actions and bad input.", [
    "Agree with Sadiq where the tests go and which small sample images to commit in `tests/images/`.",
    "Test: a clear leaf gives DIAGNOSE or REFER with a label; a blurry photo gives RETAKE without running the model; bad input (not an image, crop `\"rice\"`) gives a clear error.",
    "Test that every result has the agreed fields, and that one log row is written per call.",
    "Run the whole suite (`pytest`): your change must not break anyone else's tests.",
    PR_LINE,
  ], "Sadiq reviews these. Tests with real sample photos are what make the viva demo safe."),

  "Time predict() on the live app: under 2 s per image": g("`results/timing.md` shows the time per image for 20 photos on the live app, with the median under 2 s.", [
    "Time `predict()` locally on 20 validation photos with `time.perf_counter()`; write the median and the slowest.",
    "Do the same on the live Render link (the first request after sleep is slow: wake it first and leave that one out).",
    "If it's over 2 s: check the model is loaded once, the image is resized before anything else, and nothing is printed or saved per request.",
    "Give the numbers to Sadiq for the evaluation and to Joseph for the report.",
    PR_LINE,
  ], "The research question promises under 2 s per image on a CPU; this is where it's measured."),

  "Deploy the app on Render and test it on two phones": g("The app is live on a public link, and you tested it on two different phones.", [
    BRANCH("deploy"),
    "Make the app listen where Render expects: `demo.launch(server_name=\"0.0.0.0\", server_port=int(os.environ.get(\"PORT\", 7860)))`.",
    "Use the TFLite runtime (small) rather than full TensorFlow so it fits the free plan.",
    "On Render: **New → Web Service**, pick the team repo, set the build (`pip install -r requirements.txt`) and start (`python app.py`) commands.",
    "Open the link on two phones (one Android at least), take a real leaf photo with each and check the card.",
    "Post the link in the Chat and add it to the README.",
  ], "The free plan sleeps when idle: open the link a minute before any demo."),

  "Write report §5: the app, its pipeline and deployment": SECTION("§5 The app, its pipeline and deployment", [
    "the pipeline: photo → quality gate → model → decide() → card data → log, and why the model runs only when the photo is usable;",
    "the screens (one screenshot each, from Joseph) and the design choices (plain words, confidence as a word, one action per card);",
    "the deployment on Render and the timing per image (from `results/timing.md`);",
    "how a guidance card is chosen and shown with its source;",
    "the phone test: which phones, what worked, what you changed.",
  ], "your screenshots, `guidance.json`, `results/timing.md`"),

  "Take screenshots of all three cards for the report": g("Clear screenshots of the input screen and the DIAGNOSE, RETAKE and REFER cards are in `docs/figures/`.", [
    "Run the real app and make each card appear with a real photo.",
    "Take screenshots on a phone and on a laptop; crop them neatly.",
    "Save them to `docs/figures/` with clear names and commit them.",
    PR_LINE,
  ]),

  "Make the slides (about 10)": g("About 10 slides are ready and shared with the team, and everyone has seen their slide.", [
    "Suggested order: the problem; the research question; data; the agent loop; the model; the decision rule; the app (screenshots); results vs targets; field check and failures; conclusion.",
    "Ask each owner for one key figure or number for their slide.",
    "Big text, one idea per slide, numbers from `results/` only.",
    "Save the PDF in `slides/` and share the link in the Chat.",
  ]),

  "Record and edit the 5–8 minute demo video": g("The demo video is 5–8 minutes and shows a normal, an edge and a failure case with every member's part.", [
    "Plan the order with the team and collect each member's clip.",
    "Record the main walkthrough of the live app: a clear leaf (DIAGNOSE), a dark or blurry photo (RETAKE), a non-leaf or unclear case (REFER).",
    "Edit (Clipchamp or similar): add titles, cut pauses, check the sound, keep it between 5 and 8 minutes.",
    "Export as MP4 and share it with the team for one last check.",
  ]),

  "Upload the demo video and the slides": g("The video and slides are uploaded where the lecturer asked, and the links are in the Chat.", [
    "Upload the video (e.g. YouTube unlisted or Google Drive with “anyone with the link”), and test the link in a private window.",
    "Upload the slides the same way.",
    "Give both links to Joseph for the submission and post them in the Chat.",
  ]),

  "Practise explaining how a photo becomes a card out loud": PRACTISE("how a photo becomes a card", [
    "Walk through `app.py`: crop choice and photo in → quality check → model → decide() → card → log.",
    "Explain why confidence is shown as a word and why every diagnosis says to confirm with an officer.",
    "Show one card on the live app and explain each line on it.",
  ]),

  /* ---------------------------------------------------------------- Sadiq */

  "Write the test plan and the decision-rule test cases (tests/test_decision.py)": g("`docs/test_plan.md` lists what will be tested, and `tests/test_decision.py` holds the decision-rule cases (marked xfail until decide() is written).", [
    BRANCH("test-plan"),
    "Write `docs/test_plan.md`: unit tests (quality, crop mask, decide, logger, cards), integration (photo in → card out), evaluation (test set once), field check.",
    "Write the decision cases as pytest functions with fake inputs, e.g.: blurry photo → RETAKE; too dark → RETAKE; too bright → RETAKE; good photo, top probability above the threshold → DIAGNOSE; below the threshold → REFER; exactly at the threshold → DIAGNOSE; bad photo with a confident model → still RETAKE.",
    "Mark them `@pytest.mark.xfail` until Joseph's decide() lands, so main stays green.",
    OWN_COMMITS,
    PR_LINE,
  ], "Writing the tests first fixes what decide() must do before anyone writes it."),

  "quality.py: blur (variance of the Laplacian) and brightness": g("`ananse/quality.py` returns whether a photo passes and why, using cut-offs from `config.json`.", [
    BRANCH("quality-check"),
    "Read the image with OpenCV or Pillow and convert to grey.",
    "Blur: `cv2.Laplacian(grey, cv2.CV_64F).var()`; below `blur_min` → too blurry.",
    "Brightness: the mean grey value; below `brightness_min` → too dark, above `brightness_max` → too bright.",
    "Return a small result, e.g. `(ok, reason, blur, brightness)`.",
    NO_HARDCODE,
    "Add tests: a sharp synthetic image passes, a blurred one fails, an all-black one fails as too dark.",
    PR_LINE,
  ]),

  "Tune the cut-offs on 100 hand-labelled images and save them in config.json": g("The cut-offs in `config.json` were chosen on 100 hand-labelled images, and the labels and results are saved in `results/`.", [
    "Collect 100 images: mostly from the train split plus some deliberately bad phone photos (blurry, dark, bright). Never use test images.",
    "Label each by eye: usable or not (and why). Save `results/quality_labels.csv`.",
    "Compute blur and brightness for each and try cut-offs; pick the ones that reject most unusable photos while rejecting few usable ones.",
    "Put the chosen values in `config.json` and record the hit rates in `results/quality_tuning.md`.",
    PR_LINE,
  ]),

  "Review every PR before it's merged (roadmap rule)": g("Every merged PR in the repo has your review on it.", [
    "Turn on GitHub notifications for the repo (Watch → All activity).",
    "For each PR: read every changed line, pull and run `pytest`, check numbers come from `config.json` and nothing touches the test split.",
    "Approve, or ask for changes with a clear comment. Aim to review within a day.",
    "Tick this at the end of the project, when every PR has your review.",
  ], "Reviewing doesn't mean rewriting: point out the problem and let the author fix it."),

  "Unit tests for decide() with fake inputs: the roadmap's 7 cases": g("All 7 decision cases in `tests/test_decision.py` pass against Joseph's decide(), with no xfail left.", [
    "Pull main once decide() is merged; remove the xfail marks.",
    "Run `pytest tests/test_decision.py -v` and check each case: the three RETAKE reasons, DIAGNOSE above the threshold, REFER below it, the exact-threshold case, and quality-before-confidence.",
    "Read the threshold from `config.json` in the tests too, so they still pass when it is tuned.",
    "If a case fails, report it to Joseph with the inputs; don't change the expected answer without agreeing.",
    PR_LINE,
  ]),

  "Unit and integration tests: all pass": g("`pytest` runs at least 5 automated tests (handbook), including one photo-in → card-out integration test, and they all pass on main.", [
    BRANCH("tests"),
    "Add the missing unit tests: crop mask, logger, cards, config loading.",
    "Add an integration test: run a small sample image through the whole pipeline and check an action and a log row come out.",
    "Optional: a GitHub Action that runs `pytest` on every PR.",
    "Report the final count in the Chat (and for M4).",
    PR_LINE,
  ]),

  "Run the final test-set evaluation once (with Roland)": g("The frozen model was run once on the test split, together with Roland, and the predictions are in `results/`.", [
    "Write `notebooks/05_eval.ipynb` beforehand and try it on the **validation** split so it works first time.",
    "After tag `model-v1.0`, run it together with Roland on the test rows of `data/splits.csv`.",
    "Save `results/test_predictions.csv` (path, true, predicted, confidence, action). Don't change anything afterwards.",
  ], "Used once, after the freeze: that's what makes the score honest."),

  "Metrics table, confusion matrix and precision–coverage curve on test": g("`results/` holds the test metrics table, the confusion matrix and the precision–coverage curve, all from the single test run.", [
    "From `results/test_predictions.csv`, compute accuracy and macro-F1 over all cases, plus precision on DIAGNOSE cases, coverage (share diagnosed) and the referral and retake rates.",
    "Compare with the baseline on the same test cases (a fair comparison).",
    "Plot the normalised confusion matrix and the precision–coverage curve with matplotlib; save as PNG.",
    "Write `results/metrics.md` with the table and the targets (macro-F1 ≥ 0.85, precision ≥ 0.90): met or not.",
    PR_LINE,
  ]),

  "Field check: run 30–50 of the team's own leaf photos through the agent": g("Every field-check photo was run through the agent and `results/field_check.csv` records the action and whether it was right.", [
    "Take the 30–50 photos you and Gladys took and run each through the same pipeline as the app (a small script or notebook).",
    "Record: file, crop, what you believe it shows, the action, the label, confidence, and whether the result was right or a safe REFER/RETAKE.",
    "Summarise: how many DIAGNOSE were right, how many were referred, how many asked for a retake.",
    "Save to `results/field_check.csv` and `results/field_check.md`. No faces or locations in any photo.",
    PR_LINE,
  ], "Field photos differ from the dataset; an honest result here is valuable even if it's worse."),

  "Write report §6: evaluation, metrics, confusion matrix, field check": SECTION("§6 Evaluation", [
    "the protocol: frozen test set, used once, after the model freeze;",
    "the metrics table vs the baseline and the targets, the confusion matrix and the precision–coverage curve;",
    "the field check results;",
    "the tests (how many, what they cover).",
  ], "`results/metrics.md`, `results/field_check.md`"),

  "Practise explaining the quality gate and one failure out loud": PRACTISE("the quality gate and one failure", [
    "Open `ananse/quality.py` and explain the Laplacian variance and the brightness check, and where the cut-offs came from.",
    "Explain why quality is checked before the model.",
    "Show one real failure from the test set or the field check and explain what happened.",
  ]),
};

const FALLBACK = g("The task is finished and checked.", [
  "Read the task and the roadmap section for your part.",
  "Ask in the Chat if anything is unclear.",
  "Do it, commit it in a PR if it changes files, and tick it here.",
]);

export function guideFor(text: string): Guide {
  return GUIDES[text] ?? FALLBACK;
}
export const hasGuide = (text: string) => text in GUIDES;

/* ---------------------------------------------------------------- milestones */

export interface MilestoneGuide extends Guide { goal: string }

export const MILESTONE_GUIDES: MilestoneGuide[] = [
  {
    goal: "Everyone can push to the team repo, and the data is downloaded, cleaned and split.",
    steps: [
      "Joseph creates the folder structure, README and requirements, and sets up the chat, Kaggle and the Sunday check-in.",
      "Everyone accepts the invite, links their Git email and sets up Python 3.11 and Kaggle.",
      "Gladys downloads CCMT, removes duplicates and commits `data/splits.csv` (with Roland).",
      "Joseph wireframes the screens; Wendy agrees the pipeline contract; Sadiq writes the test plan and the decision cases.",
    ],
    doneWhen: "Every M1 task is ticked.",
  },
  {
    goal: "The baseline is trained, the test list is frozen and M3 is handed in by 17 Dec.",
    steps: [
      "Roland trains the baseline and logs 5 failures; Gladys freezes the test list and writes the guidance cards.",
      "Sadiq builds quality.py and tunes the cut-offs; Wendy builds predict() with a fake mode and Joseph the app skeleton on top of it.",
      "Joseph writes config.json and the decide() skeleton, and hands in M3.",
      "Everyone opens their first code PR; Sadiq reviews them.",
    ],
    doneWhen: "M3 is handed in and every M2 task is ticked.",
  },
  {
    goal: "The model is fine-tuned, calibrated and frozen (model-v1.0, 27 Dec), and the agent passes its tests.",
    steps: [
      "Roland fine-tunes; Wendy calibrates, picks the threshold on validation data and exports TFLite; Roland tags model-v1.0.",
      "Joseph builds the crop mask, decide() and the logger; Sadiq's decision tests pass.",
      "Wendy loads the TFLite model and chains the pipeline, with tests; Joseph finishes the result cards; Gladys writes report §2.",
      "Everyone reviews and merges a teammate's PR.",
    ],
    doneWhen: "model-v1.0 is tagged and every M3 task is ticked.",
  },
  {
    goal: "Real photo in, correct card out: the app is live, tests pass, the test set is evaluated once, and M4 is in by 8 Jan.",
    steps: [
      "Joseph and Wendy wire the real pipeline into the app; Wendy deploys it, times it and tests it on phones.",
      "Roland and Sadiq run the final test evaluation once; Sadiq makes the metrics and plots.",
      "Gladys and Joseph check the guidance cards; Gladys and Sadiq take the field photos.",
      "Joseph writes and hands in M4.",
    ],
    doneWhen: "M4 is handed in and every M4 task is ticked.",
  },
  {
    goal: "The field check and error analysis are done, every report section is drafted, and the slides and video are made.",
    steps: [
      "Sadiq runs the field check; Gladys writes the error analysis.",
      "Each owner writes their report section; Joseph drafts the full report.",
      "Everyone writes their own contribution row and logs AI help, and records their demo part.",
      "Wendy makes the slides and edits the video.",
    ],
    doneWhen: "Every M5 task is ticked.",
  },
  {
    goal: "Everything is submitted, and everyone defends their own part.",
    steps: [
      "Joseph leads the final edit and submits all eight files; Wendy uploads the video and slides.",
      "Everyone practises explaining their part and does a mock viva.",
      "On the day, wake the live app early.",
    ],
    doneWhen: "Submitted, and everyone has done their viva.",
  },
];
