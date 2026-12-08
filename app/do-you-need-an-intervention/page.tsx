import "@/styles/pages/do-you-need-an-intervention.css";
import "@/styles/components/guide-banner.css";
import { Gap } from "@/components/primitives/Gap";
import { DnaQuiz } from "@/components/sections/DnaQuiz";
import { seo } from "@/lib/seo";

export const metadata = seo("/do-you-need-an-intervention/");

export default function DoYouNeedAnInterventionPage() {
  return (
    <main id="main" className="site pg-do-you-need-an-intervention">
      <div className="dna-wrap">
        <section className="dna-hero">
          <div className="dna-container">
            <p className="dna-eb">Free Assessment</p>
            <h1 className="dna-h1">Do You Need an Intervention?</h1>
            <p className="dna-hsub">A Confidential Family Assessment</p>
            <p className="dna-hbody">
              When you’re worried about someone you love, it’s hard to know when to step in. I built this
              assessment to help you notice the patterns I usually hear about when a family first calls me. It
              takes about five minutes. Your answers stay in your browser. I’ll only ask for your name and email
              at the end, so I can share your results with you.
            </p>
            <p>
              <a className="dna-btn" href="#dna-questions">Start the Assessment</a>
            </p>
          </div>
        </section>
        <section className="dna-sec dna-sec--paper">
          <div className="dna-container">
            <p className="dna-eb">Who It’s For</p>
            <h2 className="dna-h2">Is this the right step for you?</h2>
            <div className="dna-grid2">
              <div className="dna-card dna-card--yes">
                <h3><span className="dna-pill-ico">✓</span>This assessment is for you if you’re…</h3>
                <ul>
                  <li>A parent, spouse, or family member worried about someone you love</li>
                  <li>Trying to figure out if it’s time to say something</li>
                  <li>Looking for a clearer way to talk to your family about what you’re seeing</li>
                </ul>
              </div>
              <div className="dna-card dna-card--no">
                <h3><span className="dna-pill-ico">!</span>Not the right step right now if…</h3>
                <ul>
                  <li>Someone is in immediate danger</li>
                  <li>There is a medical or psychiatric emergency unfolding</li>
                </ul>
              </div>
            </div>
            <p className="dna-danger">
              <strong>In a crisis, call 911, or call or text 988 for the Suicide and Crisis Lifeline.</strong> The
              assessment can wait. Safety can’t.
            </p>
          </div>
        </section>
        <DnaQuiz />
        <section className="dna-sec dna-sec--paper">
          <div className="dna-container">
            <p className="dna-eb">Common Questions</p>
            <h2 className="dna-h2">Frequently asked questions</h2>
            <div className="dna-faq">
              <details>
                <summary>Is this assessment really confidential?</summary>
                <div className="dna-faq-a">
                  Yes. Your answers stay in your browser and are never sent anywhere. I only see the name and email
                  you choose to share at the end.
                </div>
              </details>
              <details>
                <summary>What happens after I get my results?</summary>
                <div className="dna-faq-a">
                  You’ll see your results right on this page. I may also follow up by email with a few helpful
                  resources.
                </div>
              </details>
              <details>
                <summary>Will someone call me after I submit the form?</summary>
                <div className="dna-faq-a">
                  No unwanted calls. I’ll follow up by email, and you can reach out to me whenever you’re ready.
                </div>
              </details>
              <details>
                <summary>Is my information kept private?</summary>
                <div className="dna-faq-a">
                  Yes. I never share your information, and I keep the form simple on purpose. Please avoid entering
                  any details about your loved one’s health.
                </div>
              </details>
              <details>
                <summary>Do you work with families outside Los Angeles?</summary>
                <div className="dna-faq-a">
                  I’m based in Los Angeles and work with families across Southern California, and nationally when
                  needed.
                </div>
              </details>
              <details>
                <summary>How is my score calculated?</summary>
                <div className="dna-faq-a">
                  Each of the 18 questions is worth up to 3 points. I add them up and match your total to one of four
                  ranges, from Early Concern to Crisis Level.
                </div>
              </details>
            </div>
          </div>
        </section>
        <section className="dna-sec dna-cta-band">
          <div className="dna-container">
            <p className="dna-eb">Ready to Talk?</p>
            <h2 className="dna-h2">You don’t have to figure this out alone.</h2>
            <p>
              Taking this assessment is a good first step. When you’re ready, I’m here to talk it through.
            </p>
            <div className="dna-cta-actions">
              <a className="dna-btn dna-btn--ghost" href="tel:8668260985">866-826-0985</a>
              <a className="dna-btn" href="/contact-us/">Request a Confidential Consultation</a>
            </div>
          </div>
        </section>
        <section className="dna-sec dna-sec--mint">
          <div className="dna-container">
            <p className="dna-eb">Helpful Resources</p>
            <h2 className="dna-h2">Authoritative places to learn more</h2>
            <p className="dna-lead">
              For more information, these national, government-backed sources can help.
            </p>
            <ul className="dna-reslist">
              <li>
                <a href="https://www.samhsa.gov/find-help/national-helpline" target="_blank" rel="noopener nofollow">
                  SAMHSA National Helpline (1-800-662-HELP)
                </a>
                <span>Free, confidential treatment referral and information</span>
              </li>
              <li>
                <a href="https://988lifeline.org/" target="_blank" rel="noopener nofollow">
                  988 Suicide and Crisis Lifeline
                </a>
                <span>Call or text 988 for immediate mental health crisis support</span>
              </li>
              <li>
                <a href="https://www.nimh.nih.gov/health/find-help" target="_blank" rel="noopener nofollow">
                  National Institute of Mental Health: Find Help
                </a>
                <span>A government guide to finding mental health treatment</span>
              </li>
              <li>
                <a href="https://nida.nih.gov/research-topics/treatment" target="_blank" rel="noopener nofollow">
                  National Institute on Drug Abuse: Treatment
                </a>
                <span>Evidence-based research on addiction treatment</span>
              </li>
              <li>
                <a href="https://findtreatment.gov/" target="_blank" rel="noopener nofollow">
                  FindTreatment.gov
                </a>
                <span>Federal directory of licensed treatment facilities</span>
              </li>
              <li>
                <a href="https://www.dhcs.ca.gov/services/Pages/ProviderSearch.aspx" target="_blank" rel="noopener nofollow">
                  California DHCS Provider Search
                </a>
                <span>California Dept. of Health Care Services licensed providers</span>
              </li>
            </ul>
          </div>
        </section>
        <p className="dna-disclaimer">
          This assessment doesn’t diagnose a medical or mental health condition, and it isn’t a replacement
          for evaluation by a licensed professional.
        </p>
      </div>
      <Gap />
    </main>
  );
}
