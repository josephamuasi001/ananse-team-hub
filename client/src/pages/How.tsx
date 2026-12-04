import { Link } from "react-router";

/**
 * How ANANSE works: the three actions, the agent loop, and the headline results.
 * Every number here is copied from results/summary.json and results/agent_action_counts.csv
 * in the ANANSE repo (frozen model-v1.0, 1,807 held-out test images).
 */
export default function How() {
  return (
    <section data-view="how" className="band on"><div className="wrap">
      <h1>How ANANSE works</h1>
      <p className="lede">A farmer picks <b>cassava</b> or <b>maize</b> and takes one leaf photo. ANANSE checks the photo, runs a small image model, and then does exactly one of three things. There is no chatbot and no LLM: just a trained model and explicit, tested rules. Every case is logged with no personal data.</p>

      <div className="acts">
        <div className="act diag">
          <h3><span>DIAGNOSE</span> A likely problem, with safe steps</h3>
          <p className="when">When the photo is clear and the calibrated confidence is at least the threshold (0.50, fixed on validation data before testing).</p>
          <div className="card"><b>What it shows:</b> the disease or pest, what it is in one or two lines, general next steps summarised from a cited source (MoFA, IITA, CABI, FAO…), and <b>“confirm with your extension officer”</b>. Confidence is shown in words, not as a raw number.</div>
          <p className="when">Owners: Roland (model), Joseph (rules), Gladys (guidance cards), Wendy (the card).</p>
        </div>
        <div className="act ret">
          <h3><span>RETAKE</span> The photo isn't usable</h3>
          <p className="when">When the photo is too blurry (variance of the Laplacian below 5) or too dark or bright (mean grey level outside 40–220). The model isn't run at all.</p>
          <div className="card"><b>What it shows:</b> what went wrong (“too blurry”, “too dark”) and a tip: hold the phone steady, one leaf, in daylight.</div>
          <p className="when">Owner: Sadiq (quality gate and its tests).</p>
        </div>
        <div className="act ref">
          <h3><span>REFER</span> Not sure, so ask a person</h3>
          <p className="when">When the photo is fine but the model isn't confident enough.</p>
          <div className="card"><b>What it shows:</b> “We are not sure. Please show this leaf to an extension officer.” It never shows a guess.</div>
          <p className="when">Owners: Joseph (rules), Roland (calibration and threshold).</p>
        </div>
      </div>

      <h2 style={{ marginTop: 36 }}>The agent loop and the architecture</h2>
      <div className="figs">
        <figure className="wide"><img src="/figures/agent_loop.png" alt="The agent loop: observe crop and photo, perceive blur and brightness, infer calibrated crop-masked probabilities, decide with the rules, act with one card, log the case." loading="lazy" />
          <figcaption>The loop the handbook asks for: input → decision → action → log (<code>docs/figures/agent_loop.png</code>).</figcaption></figure>
        <figure><img src="/figures/architecture.png" alt="ANANSE's architecture: offline Kaggle notebooks 01–06, then the online agent: farmer, perception, quality gate, TFLite model, policy, the three actions, guidance cards, the case log and the extension officer, with the data boundary." loading="lazy" />
          <figcaption>Services, models, people and data boundaries (<code>docs/figures/architecture.png</code>).</figcaption></figure>
      </div>

      <h2 style={{ marginTop: 36 }}>Our results on 1,807 held-out test images</h2>
      <p className="lede">From one run of the frozen model on the locked test set (notebook 05). These are the numbers everyone should be able to explain.</p>
      <div className="nums">
        <div><b>0.889</b><small>Macro-F1 across the 12 classes (target ≥ 0.85: met)</small></div>
        <div><b>0.898</b><small>Precision of the diagnoses given (target ≥ 0.90: narrowly missed; 95% CI 0.882–0.912)</small></div>
        <div><b>0.887 → 0.898</b><small>Precision without and with the REFER threshold</small></div>
        <div><b>1,736 · 43 · 28</b><small>Test cases diagnosed · referred · retaken</small></div>
        <div><b>18 ms</b><small>Mean time per image on CPU (target under 2 s)</small></div>
        <div><b>T = 1.19</b><small>Temperature from calibration on validation data</small></div>
      </div>
      <div className="figs">
        <figure><img src="/figures/precision_coverage_test.png" alt="Precision and coverage of diagnoses against the threshold on the test set." loading="lazy" />
          <figcaption>Precision against coverage as the threshold rises.</figcaption></figure>
        <figure><img src="/figures/confusion_matrix_normalised.png" alt="Normalised confusion matrix of the 12 classes on the test set." loading="lazy" />
          <figcaption>Where the model gets confused (e.g. cassava brown spot and bacterial blight).</figcaption></figure>
      </div>
      <p className="note" style={{ marginTop: 14 }}>Known failures to be ready for in the viva: insect close-ups sent to RETAKE (T1144), similar diseases confused (T0410), and a non-leaf image diagnosed confidently (the out-of-distribution case). See <code>docs/VIVA_GUIDE.md</code>.</p>

      <Link className="cta" to="/roadmap"><h3>See what's left to do</h3><span>Roadmap · milestones · everyone's spider →</span></Link>
    </div></section>
  );
}
