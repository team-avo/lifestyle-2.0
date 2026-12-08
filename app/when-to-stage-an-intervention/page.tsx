import "@/styles/pages/when-to-stage-an-intervention.css";
import "@/styles/components/guide-banner.css";
import { JsonLd } from "@/components/JsonLd";
import { SignalQuiz } from "@/components/sections/SignalQuiz";
import jsonLd from "@/data/jsonld/when-to-stage-an-intervention.json";
import { seo } from "@/lib/seo";

export const metadata = seo("/when-to-stage-an-intervention/");

export default function WhenToStageAnInterventionPage() {
  return (
    <main id="main" className="site pg-when-to-stage-an-intervention">
      <JsonLd data={jsonLd} />
      <div className="aycm">
        <header className="hero">
          <div className="wrap">
            <div className="eyebrow">A Family Checklist</div>
            <h1>When to Stage an Intervention</h1>
            <div className="sub">Ten signals, and what they mean for your family</div>
            <p>
              Most tools ask how serious a situation has become. This one asks something narrower. An intervention
              is a specific tool, and this checklist tells you whether it is the right tool for your family right
              now. It takes about three minutes.
            </p>
            <a className="btn pale" href="#checklist">Start the checklist</a>
          </div>
        </header>
        <div>
          <section>
            <div className="wrap center">
              <div className="slabel">Who it is for</div>
              <h2>Is this the right step for you?</h2>
              <div className="two">
                <div>
                  <h3><span className="chip g">✓</span> This checklist is for you if you are</h3>
                  <ul>
                    <li className="g">
                      <i>✓</i> Wondering whether it is too early, or already too late, to act
                    </li>
                    <li className="g"><i>✓</i> Weighing up whether a formal intervention is overkill</li>
                    <li className="g"><i>✓</i> Getting different opinions from different family members</li>
                    <li className="g"><i>✓</i> Wanting something concrete to bring to that conversation</li>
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
                <b>In a crisis, call 911, or call or text 988 for the Suicide and Crisis Lifeline.</b> The checklist
                can wait. Safety cannot.
              </div>
              <div className="weights">
                <b>If you have already taken the online assessment.</b> That one looks at what has been happening
                with your loved one over the last three months. This one looks at whether your family is in a
                position to act. They answer different questions, so it is worth doing both.
              </div>
            </div>
          </section>
          <section className="assess" id="checklist">
            <div className="wrap center">
              <div className="slabel">The checklist</div>
              <h2>Ten signals, about three minutes</h2>
              <p className="muted narrow">
                Answer only what you are reasonably sure about. If you genuinely do not know, choose not sure. A
                guess in either direction makes the result less useful to you.
              </p>
              <SignalQuiz />
            </div>
          </section>
          <section>
            <div className="wrap narrow">
              <div className="stopbox">
                <h3>When an intervention is not the right step</h3>
                <p className="muted small">
                  Some situations call for something else first. These are not reasons to give up. They are reasons to
                  act differently.
                </p>
                <ul>
                  <li>
                    <i>!</i> Someone is in immediate danger, or there is a medical or psychiatric emergency. Call 911.
                  </li>
                  <li>
                    <i>!</i> There is violence, a threat of violence, or a weapon involved. Leave and get help. That is
                    a safety matter, not a family conversation to be arranged.
                  </li>
                  <li>
                    <i>!</i> The person you are worried about is a minor. Different options apply, and I can talk you
                    through them.
                  </li>
                  <li>
                    <i>!</i> They are already asking for help. Help them get it. An intervention is for when that
                    request is not coming.
                  </li>
                  <li>
                    <i>!</i> Nobody except you sees a problem yet. Start by talking to one other person who knows them.
                  </li>
                  <li><i>!</i> You have not yet had one honest, calm, direct conversation. Start there.</li>
                </ul>
              </div>
            </div>
          </section>
          <section>
            <div className="wrap narrow">
              <div className="center">
                <div className="slabel">Common questions</div>
                <h2>Frequently asked questions</h2>
              </div>
              <details>
                <summary>How is this different from the 18 question assessment?</summary>
                <div className="a">
                  The assessment measures what has been happening with the person you are worried about. This
                  checklist measures whether your family is in a position to hold a structured conversation. A
                  situation can be serious and still not call for an intervention this month, and a less severe one
                  can be exactly the right moment. They answer different questions.
                </div>
              </details>
              <details>
                <summary>How is my result calculated?</summary>
                <div className="a">
                  It counts how many signals you answered yes to, out of ten, and places that in one of four ranges.
                  It is a straightforward count of things you told me. It is not a clinical or diagnostic measure, and
                  there is no validated research instrument behind it.
                </div>
              </details>
              <details>
                <summary>Do some signals matter more than others?</summary>
                <div className="a">
                  Yes. Signals 7 and 8 carry more weight than the rest. A family that cannot agree, or that has
                  nothing concrete to offer on the day, tends to struggle no matter how serious the situation is. If
                  those two are blank, they are usually the place to start.
                </div>
              </details>
              <details>
                <summary>What if I score low but I am still worried?</summary>
                <div className="a">
                  A low count does not mean nothing is wrong. It usually means an intervention is not the tool for
                  this month, and that something else comes first. The result page suggests what.
                </div>
              </details>
              <details>
                <summary>Is this confidential?</summary>
                <div className="a">
                  Yes. Your answers are stored in your own browser on your own device. They are not sent to me, and I
                  cannot see them unless you choose to share them.
                </div>
              </details>
              <details>
                <summary>Will someone call me after I use this?</summary>
                <div className="a">
                  Only if you ask. There is no form to complete in order to see your result, and I do not receive your
                  answers.
                </div>
              </details>
              <details>
                <summary>Does an intervention actually work?</summary>
                <div className="a">
                  No interventionist can promise an outcome, and I would distrust anyone who told you otherwise. What
                  preparation buys you is a better run attempt, a family speaking with one voice, and a clear next
                  step ready if the answer is yes. A first refusal is also common and it is rarely the end.
                </div>
              </details>
            </div>
          </section>
          <section className="cta">
            <div className="wrap">
              <div className="slabel" style={{ color: "#9FBCB0" }}>Ready to talk?</div>
              <h2>Not sure what your result means?</h2>
              <p>
                That is a normal place to be, and it is worth twenty minutes on the phone rather than another month
                of wondering.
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
                <a href="/family-intervention-assessment/">Are You Carrying Too Much?</a>
              </div>
            </div>
          </section>
        </div>
      </div>
    </main>
  );
}
