import "@/styles/pages/family-intervention-assessment.css";
import "@/styles/components/guide-banner.css";
import { JsonLd } from "@/components/JsonLd";
import { CarryingQuiz } from "@/components/sections/CarryingQuiz";
import jsonLd from "@/data/jsonld/family-intervention-assessment.json";
import { seo } from "@/lib/seo";

export const metadata = seo("/family-intervention-assessment/");

export default function FamilyInterventionAssessmentPage() {
  return (
    <main id="main" className="site pg-family-intervention-assessment">
      <JsonLd data={jsonLd} />
      <div className="aycm">
        <header className="hero">
          <div className="wrap">
            <div className="eyebrow">A Family Assessment</div>
            <h1>Are You Carrying Too Much?</h1>
            <div className="sub">A Confidential Family Assessment</div>
            <p>
              When someone you love is struggling, it is easy to take on more and more without noticing. I built
              this assessment to help you see what you have actually been carrying. It takes about five minutes.
              Your answers stay in your browser.
            </p>
            <a className="btn pale" href="#assessment">Start the assessment</a>
          </div>
        </header>
        <div>
          <section>
            <div className="wrap center">
              <div className="slabel">Who it is for</div>
              <h2>Is this the right step for you?</h2>
              <div className="two">
                <div>
                  <h3><span className="chip g">✓</span> This assessment is for you if you are</h3>
                  <ul>
                    <li className="g">
                      <i>✓</i> A parent, spouse or family member supporting someone who is struggling
                    </li>
                    <li className="g"><i>✓</i> Wondering where support ends and enabling begins</li>
                    <li className="g"><i>✓</i> Tired, and unsure whether that is reasonable</li>
                    <li className="g"><i>✓</i> Thinking about changing something, but not sure what</li>
                  </ul>
                </div>
                <div>
                  <h3><span className="chip r">!</span> Not the right step right now if</h3>
                  <ul>
                    <li className="r"><i>!</i> Someone is in immediate danger</li>
                    <li className="r"><i>!</i> There is a medical or psychiatric emergency unfolding</li>
                    <li className="r"><i>!</i> There is violence, or a threat of violence, in the home</li>
                  </ul>
                </div>
              </div>
              <div className="crisis">
                <b>In a crisis, call 911, or call or text 988 for the Suicide and Crisis Lifeline.</b> The
                assessment can wait. Safety cannot.
              </div>
            </div>
          </section>
          <section className="assess" id="assessment">
            <div className="wrap center">
              <div className="slabel">The assessment</div>
              <h2>18 questions, about five minutes</h2>
              <p className="muted narrow">
                Think back over the last three months. For each one, choose whichever answer fits best. There are no
                right answers, and nothing here is a judgement of you.
              </p>
              <CarryingQuiz />
            </div>
          </section>
          <section>
            <div className="wrap narrow">
              <div className="center">
                <div className="slabel">Common questions</div>
                <h2>Frequently asked questions</h2>
              </div>
              <details>
                <summary>Is this assessment really confidential?</summary>
                <div className="a">
                  Yes. Your answers are stored in your own browser on your own device. They are not sent to me, and I
                  cannot see them unless you choose to share them.
                </div>
              </details>
              <details>
                <summary>How is my result calculated?</summary>
                <div className="a">
                  Each answer is worth a simple number: never is 0, rarely is 1, often is 2, and frequently is 3.
                  Those numbers are added up across the 18 questions, giving a total between 0 and 54, which falls
                  into one of four ranges. It is a straightforward frequency count of things you told me, not a
                  clinical or diagnostic measure, and there is no validated research instrument behind it.
                </div>
              </details>
              <details>
                <summary>Does a high result mean I have done something wrong?</summary>
                <div className="a">
                  No. Almost everything on this list is something a loving person does for someone they are worried
                  about. A high total usually means you have been holding a great deal on your own for a long time. It
                  is a description of your situation, not a judgement of you.
                </div>
              </details>
              <details>
                <summary>What happens after I get my result?</summary>
                <div className="a">
                  Nothing automatic. You will see your result and some suggestions on the page. You can print it, keep
                  it, or close the page. Whether you contact me is entirely your decision.
                </div>
              </details>
              <details>
                <summary>Will someone call me after I take it?</summary>
                <div className="a">
                  Only if you ask. There is no form to complete in order to see your result, and I do not receive your
                  answers.
                </div>
              </details>
              <details>
                <summary>Is this a diagnosis?</summary>
                <div className="a">
                  No. This assessment does not diagnose any medical or mental health condition, in you or in anyone
                  else, and it is not a replacement for evaluation by a licensed professional.
                </div>
              </details>
              <details>
                <summary>Do you work with families outside Los Angeles?</summary>
                <div className="a">
                  Yes. I am based in Los Angeles and work with families across the United States, travelling where
                  that is the right approach and coordinating remotely where it is not.
                </div>
              </details>
            </div>
          </section>
          <section className="cta">
            <div className="wrap">
              <div className="slabel" style={{ color: "#9FBCB0" }}>Ready to talk?</div>
              <h2>You do not have to figure this out alone.</h2>
              <p>
                Taking this assessment is a good first step. When you are ready, I am here to talk it through.
              </p>
              <div className="btnrow">
                <a className="btn pale" href="/contact-us/">Request a Confidential Consultation</a>
              </div>
            </div>
          </section>
          <footer>
            <div className="wrap">
              <p>
                I am Chris Howard, founder of Lifestyle Interventions in Los Angeles. I hold the CADC-III and CCMI-M
                credentials. I do not operate a treatment facility and I do not take referral fees.
              </p>
              <p>lifestyleinterventions.com · © 2026 Lifestyle Interventions</p>
            </div>
          </footer>
          <section className="related">
            <div className="wrap center">
              <div className="slabel">More assessments</div>
              <h2>More assessments like this</h2>
              <div className="rellinks">
                <a href="/do-you-need-an-intervention/">Do You Need an Intervention?</a>
              </div>
            </div>
          </section>
        </div>
      </div>
    </main>
  );
}
