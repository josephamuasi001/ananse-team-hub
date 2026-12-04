import { Link } from "react-router";

/**
 * How ANANSE works: the three actions, the agent loop, and the targets from the problem pitch.
 * The team builds it from scratch, so there are no results here yet: the real numbers belong
 * in the team repo's results/ once the frozen model has been evaluated once on the test set.
 */
export default function How() {
  return (
    <section data-view="how" className="band on"><div className="wrap">
      <h1>How ANANSE works</h1>
      <p className="lede">A farmer picks <b>cassava</b> or <b>maize</b> and takes one leaf photo. ANANSE checks the photo, runs a small image model, and then does exactly one of three things. There is no chatbot and no LLM: just a trained model and explicit, tested rules. Every case is logged with no personal data.</p>

      <div className="acts">
        <div className="act diag">
          <h3><span>DIAGNOSE</span> A likely problem, with safe steps</h3>
          <p className="when">When the photo is clear and the calibrated confidence is at least the threshold (chosen by Wendy on validation data, kept in <code>config.json</code>).</p>
          <div className="card"><b>What it shows:</b> the disease or pest, what it is in one or two lines, general next steps summarised from a cited source (e.g. MoFA, IITA, CABI, FAO), and <b>“confirm with your extension officer”</b>. Confidence is shown in words, not as a raw number.</div>
          <p className="when">Built by: Roland (model), Wendy (calibration, threshold and the pipeline that runs it all), Joseph (rules and the card on screen), Gladys (guidance cards).</p>
        </div>
        <div className="act ret">
          <h3><span>RETAKE</span> The photo isn't usable</h3>
          <p className="when">When the photo is too blurry (variance of the Laplacian below a cut-off) or too dark or too bright (mean grey level outside a range). Sadiq tunes the cut-offs on 100 hand-labelled images and keeps them in <code>config.json</code>. The model isn't run at all.</p>
          <div className="card"><b>What it shows:</b> what went wrong (“too blurry”, “too dark”) and a tip: hold the phone steady, one leaf, in daylight.</div>
          <p className="when">Built by: Sadiq (quality gate and its tests).</p>
        </div>
        <div className="act ref">
          <h3><span>REFER</span> Not sure, so ask a person</h3>
          <p className="when">When the photo is fine but the model isn't confident enough.</p>
          <div className="card"><b>What it shows:</b> “We are not sure. Please show this leaf to an extension officer.” It never shows a guess.</div>
          <p className="when">Built by: Joseph (rules), Wendy (calibration and threshold).</p>
        </div>
      </div>

      <h2 style={{ marginTop: 36 }}>The agent loop</h2>
      <div className="figs">
        <figure className="wide"><img src="/figures/agent_loop.png" alt="The agent loop: observe crop and photo, perceive blur and brightness, infer calibrated crop-masked probabilities, decide with the rules, act with one card, log the case." loading="lazy" />
          <figcaption>The loop the handbook asks for: input → decision → action → log. Our version goes in the report (§3).</figcaption></figure>
      </div>

      <h2 style={{ marginTop: 36 }}>The targets we're building to</h2>
      <p className="lede">From our problem pitch. They are judged once, on the frozen test set, after the model freeze on 27 December. Until then nobody knows the numbers, and that's the point: no tuning on the test set.</p>
      <div className="nums">
        <div><b>≥ 0.85</b><small>Macro-F1 across the 12 classes (every class counts equally)</small></div>
        <div><b>≥ 0.90</b><small>Precision of the diagnoses ANANSE gives (when it says DIAGNOSE, it should be right)</small></div>
        <div><b>Reported</b><small>Referral and retake rates: how often ANANSE says “not sure” or “take it again”</small></div>
        <div><b>&lt; 2 s</b><small>Time per image on a laptop CPU, quality check included</small></div>
        <div><b>vs baseline</b><small>Fine-tuned + calibrated model against the frozen MobileNetV2 baseline, same split</small></div>
        <div><b>30–50</b><small>Of our own phone photos in the field check</small></div>
      </div>
      <p className="note" style={{ marginTop: 14 }}>The research question: can a MobileNetV2 fine-tuned on Ghanaian field images reach macro-F1 ≥ 0.85 on the 12 cassava and maize classes, and does a confidence threshold chosen on validation data raise the precision of issued diagnoses to ≥ 0.90, with under 2 s per image on a CPU? Sadiq's evaluation and Gladys's error analysis answer it in the report (§6, §7).</p>

      <Link className="cta" to="/roadmap"><h3>See what's left to do</h3><span>Roadmap · milestones · everyone's spider →</span></Link>
    </div></section>
  );
}
