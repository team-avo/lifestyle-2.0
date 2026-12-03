import "@/styles/pages/what-to-say-phrase-cards.css";
import { seo } from "@/lib/seo";

export const metadata = seo("/what-to-say-phrase-cards/");

export default function WhatToSayPhraseCardsPage() {
  return (
    <main id="main" className="site pg-what-to-say-phrase-cards">
      <div className="lsi-pc">
        <div className="pc-emergency">
          <p>
            <strong>If someone is in immediate danger, call 911.</strong> Tell the dispatcher clearly that this
            is a mental health crisis, and describe what you have seen rather than what you fear.
          </p>
          <p>
            If they are talking about not wanting to be here, or about ending their life, call or
            text <strong>988</strong>. Do not leave them alone, and do not promise to keep it secret.
          </p>
          <p>
            Los Angeles County residents can reach the Department of Mental Health ACCESS line
            on <strong>800-854-7771</strong>. That line can dispatch a mobile crisis team, which is often a
            better fit than a patrol response.
          </p>
        </div>
        <h1>What to Say, and What Not to Say</h1>
        <p className="lede">
          Phrase cards for families. Words that help, and words that make it worse, when someone you love is
          in crisis. Made to be scanned in a hurry, because families rarely have a quiet evening to prepare.
        </p>
        <div className="pc-downloads">
          <a
            className="pc-btn"
            href="https://lifestyleinterventions.com/wp-content/uploads/2026/09/Lifestyle-Interventions-What-To-Say-Phrase-Cards.pdf"
            target="_blank"
            rel="noopener"
          >
            Download the PDF
          </a>
          <br />
          <a className="pc-btn outline" href="#short-version">Jump to the short version</a>
        </div>
        <h2>Three rules that matter more than any phrase</h2>
        <div className="pc-rules">
          <div className="pc-rule">
            <div className="num">1</div>
            <h4>Not while they are intoxicated</h4>
            <p>
              Very little said to someone who has been drinking or using heavily is remembered or acted on. Wait
              for a sober window, even a short one.
            </p>
          </div>
          <div className="pc-rule">
            <div className="num">2</div>
            <h4>Describe, do not diagnose</h4>
            <p>
              “You did not remember Thursday” is harder to argue with than “you are an addict”. The label starts a
              fight about the word.
            </p>
          </div>
          <div className="pc-rule">
            <div className="num">3</div>
            <h4>Say less than you want to</h4>
            <p>
              The instinct in crisis is to say everything at once. One clear point lands. Five points become an
              argument.
            </p>
          </div>
        </div>
        <p>
          <strong>One thing to let go of:</strong> there is no perfect sentence. Families often freeze because
          they are waiting to find the right words. Showing up calmly and saying something imperfect is better
          than saying nothing while you look for the ideal phrasing.
        </p>
        <h2>When the conversation starts</h2>
        <div className="pc-scenario">
          <h3>Opening the subject at all</h3>
          <div className="pc-cols">
            <div className="pc-col say">
              <div className="pc-label">Say something like</div>
              <ul>
                <li>“I want to talk about something, and I am not here to have a fight.”</li>
                <li>“I have been worried for a while and I have not said so.”</li>
                <li>“Can I tell you what I have noticed?”</li>
              </ul>
            </div>
            <div className="pc-col avoid">
              <div className="pc-label">Try not to say</div>
              <ul>
                <li>“We need to talk.” It reads as an ambush before you begin.</li>
                <li>“Everyone has noticed.” It turns one conversation into a pile-on.</li>
                <li>
                  “I have been meaning to say this for months.” It invites a fight about why you waited.
                </li>
              </ul>
            </div>
          </div>
          <p className="pc-note">
            Naming your intention first lowers the temperature. Most people brace for an attack the moment a
            serious conversation opens.
          </p>
        </div>
        <div className="pc-scenario">
          <h3>They deny there is a problem</h3>
          <div className="pc-cols">
            <div className="pc-col say">
              <div className="pc-label">Say something like</div>
              <ul>
                <li>“I am not asking you to agree with me. I am telling you what I saw.”</li>
                <li>“You may be right. I still want you to see someone.”</li>
                <li>“I am not going to argue about the word.”</li>
              </ul>
            </div>
            <div className="pc-col avoid">
              <div className="pc-label">Try not to say</div>
              <ul>
                <li>“You are in denial.” It is a diagnosis and it will be rejected.</li>
                <li>“How can you not see it?” It asks them to lose the argument.</li>
                <li>Listing evidence like a case. It makes them a defendant.</li>
              </ul>
            </div>
          </div>
          <p className="pc-note">
            You do not need them to accept a label. You need them to accept a next step. Those are different,
            and the second is easier.
          </p>
        </div>
        <div className="pc-scenario">
          <h3>They get angry</h3>
          <div className="pc-cols">
            <div className="pc-col say">
              <div className="pc-label">Say something like</div>
              <ul>
                <li>“I am not going to shout. I will come back to this.”</li>
                <li>“I can hear you are angry. I still love you.”</li>
                <li>“I am going to stop now. This matters too much to do badly.”</li>
              </ul>
            </div>
            <div className="pc-col avoid">
              <div className="pc-label">Try not to say</div>
              <ul>
                <li>“Calm down.” It has never once worked.</li>
                <li>“This is exactly what I mean.” It uses their reaction as evidence.</li>
                <li>Anything said back at the same volume.</li>
              </ul>
            </div>
          </div>
          <p className="pc-note">
            Anger often means something landed. Leaving the conversation calmly is not losing it. It keeps the
            door open for tomorrow.
          </p>
        </div>
        <h2>When they push back</h2>
        <div className="pc-scenario">
          <h3>They say they will handle it on their own</h3>
          <div className="pc-cols">
            <div className="pc-col say">
              <div className="pc-label">Say something like</div>
              <ul>
                <li>“I would like that. What would that look like this week?”</li>
                <li>“What will be different this time?”</li>
                <li>“I will support that. I would still like someone else involved.”</li>
              </ul>
            </div>
            <div className="pc-col avoid">
              <div className="pc-label">Try not to say</div>
              <ul>
                <li>“You have said that before.” True, and it ends the conversation.</li>
                <li>“I will believe it when I see it.”</li>
                <li>Nothing at all. Silent agreement becomes a deadline nobody set.</li>
              </ul>
            </div>
          </div>
          <p className="pc-note">
            Treat it as a starting point rather than a resolution. Agree in advance what you will both do if it
            does not hold, while the goodwill is still there.
          </p>
        </div>
        <div className="pc-scenario">
          <h3>They ask for money</h3>
          <div className="pc-cols">
            <div className="pc-col say">
              <div className="pc-label">Say something like</div>
              <ul>
                <li>“I am not going to give you cash. I will pay for treatment.”</li>
                <li>“I will pay that bill directly, not to you.”</li>
                <li>“The answer is no, and I love you.”</li>
              </ul>
            </div>
            <div className="pc-col avoid">
              <div className="pc-label">Try not to say</div>
              <ul>
                <li>“This is the last time.” Only say it if it is.</li>
                <li>“What do you need it for?” You will get an answer you cannot check.</li>
                <li>“Ask your father.” It moves the problem, it does not solve it.</li>
              </ul>
            </div>
          </div>
          <p className="pc-note">
            Refuse the problem and fund the solution in the same breath. It is the clearest way to show this is
            not about withdrawing love.
          </p>
        </div>
        <div className="pc-scenario">
          <h3>They threaten to cut contact</h3>
          <div className="pc-cols">
            <div className="pc-col say">
              <div className="pc-label">Say something like</div>
              <ul>
                <li>“I hope you do not. My door stays open either way.”</li>
                <li>“I am not going to change my mind to stop you leaving.”</li>
                <li>“I will still be here when you want to talk.”</li>
              </ul>
            </div>
            <div className="pc-col avoid">
              <div className="pc-label">Try not to say</div>
              <ul>
                <li>“Fine, go then.” Said in the moment, hard to take back.</li>
                <li>Reversing the limit to keep them. It teaches that threats work.</li>
                <li>“You are just like your father.” Never useful, always remembered.</li>
              </ul>
            </div>
          </div>
          <p className="pc-note">
            This is the moment families most often fold. Holding the limit while keeping warmth is difficult and
            it is the whole skill.
          </p>
        </div>
        <h2>The harder moments</h2>
        <div className="pc-scenario">
          <h3>They are ashamed, or crying</h3>
          <div className="pc-cols">
            <div className="pc-col say">
              <div className="pc-label">Say something like</div>
              <ul>
                <li>“You are not a bad person. This is not a character problem.”</li>
                <li>“I am not disappointed in you. I am worried about you.”</li>
                <li>“You do not have to explain it to me right now.”</li>
              </ul>
            </div>
            <div className="pc-col avoid">
              <div className="pc-label">Try not to say</div>
              <ul>
                <li>“Look what you are doing to your mother.”</li>
                <li>“You should be ashamed.” Shame drives the behaviour further underground.</li>
                <li>Rushing to reassure so the moment ends. Let it sit.</li>
              </ul>
            </div>
          </div>
          <p className="pc-note">
            Shame is usually already doing more work than you realise. Adding to it tends to produce secrecy
            rather than change.
          </p>
        </div>
        <div className="pc-scenario">
          <h3>They blame you, or the family</h3>
          <div className="pc-cols">
            <div className="pc-col say">
              <div className="pc-label">Say something like</div>
              <ul>
                <li>“You may be right about some of that. I still want you to get help.”</li>
                <li>“We can talk about my part properly, another day.”</li>
                <li>“I am not going to defend myself right now.”</li>
              </ul>
            </div>
            <div className="pc-col avoid">
              <div className="pc-label">Try not to say</div>
              <ul>
                <li>Defending yourself point by point. The subject has now changed.</li>
                <li>“After everything I have done for you.”</li>
                <li>“That is not what happened.” Even when it is not.</li>
              </ul>
            </div>
          </div>
          <p className="pc-note">
            Accepting a piece of it costs you nothing and removes the argument they were hoping to have. The
            subject stays where you put it.
          </p>
        </div>
        <div className="pc-scenario">
          <h3>They talk about not wanting to be here</h3>
          <div className="pc-cols">
            <div className="pc-col say">
              <div className="pc-label">Say something like</div>
              <ul>
                <li>“I am glad you told me. I am not going anywhere.”</li>
                <li>“Can we call 988 together, right now?”</li>
                <li>“I am going to stay with you.”</li>
              </ul>
            </div>
            <div className="pc-col avoid">
              <div className="pc-label">Try not to say</div>
              <ul>
                <li>“You do not mean that.” It teaches them not to tell you again.</li>
                <li>“Think about your family.” It adds guilt to despair.</li>
                <li>“I promise I will not tell anyone.” Never promise this.</li>
              </ul>
            </div>
          </div>
          <p className="pc-note">
            Take it seriously every time. Stay with them, and call or text 988 together. If there is immediate
            danger, call 911. This is the one card where you stop managing and start getting help.
          </p>
        </div>
        <h2 id="short-version">The short version</h2>
        <p>If you only remember one section, make it this one.</p>
        <div className="pc-short">
          <div className="pc-cols">
            <div className="pc-col say">
              <div className="pc-label">Phrases that nearly always help</div>
              <ul>
                <li>“I love you and that is not changing.”</li>
                <li>“I am not here to have a fight.”</li>
                <li>“Here is what I noticed.”</li>
                <li>“I am not going to argue about the word.”</li>
                <li>“The answer is no, and I love you.”</li>
                <li>“I will help you get there.”</li>
                <li>“I am not going anywhere.”</li>
                <li>“I am going to stop now and come back to this.”</li>
              </ul>
            </div>
            <div className="pc-col avoid">
              <div className="pc-label">Phrases that nearly always hurt</div>
              <ul>
                <li>“Calm down.”</li>
                <li>“You are in denial.”</li>
                <li>“After everything I have done for you.”</li>
                <li>“This is the last time.” (unless it is)</li>
                <li>“Look what you are doing to this family.”</li>
                <li>“You are just like your father.”</li>
                <li>“Everyone has noticed.”</li>
                <li>“I promise I will not tell anyone.”</li>
              </ul>
            </div>
          </div>
          <div className="pc-only-three">
            If you can only do three things: wait for a sober moment, say one thing not five, and leave the door
            open when you go.
          </div>
        </div>
        <h2>After the conversation</h2>
        <p>
          Write down what was said while it is fresh, including what they agreed to. Tell one other person in
          the family what happened. Expect to feel worse before you feel better. That is normal and it is not
          a sign you did it wrong.
        </p>
        <p>
          <strong>If it went badly:</strong> a conversation that ends in an argument is not a failed
          relationship, and a refusal is not the end of the process. What decides things is usually whether
          the family stays consistent afterwards, not how well any single conversation went.
        </p>
        <h2>Trusted resources</h2>
        <div className="pc-resources">
          <div className="pc-resource">
            <h4>Emergency: call 911</h4>
            <p>For immediate danger, or a medical or psychiatric emergency.</p>
          </div>
          <div className="pc-resource">
            <h4>988 Suicide and Crisis Lifeline: call or text 988</h4>
            <p>Confidential support at any hour, at no cost to the caller. Chat at 988lifeline.org.</p>
          </div>
          <div className="pc-resource">
            <h4>LA County DMH ACCESS Line: 800-854-7771</h4>
            <p>County mental health support, able to dispatch a mobile crisis team.</p>
          </div>
          <div className="pc-resource">
            <h4>SAMHSA National Helpline: 1-800-662-4357</h4>
            <p>Confidential information and referrals to treatment and support services.</p>
          </div>
          <div className="pc-resource">
            <h4>Al-Anon and Nar-Anon Family Groups</h4>
            <p>
              Meetings for families affected by another person’s drinking or drug use. Open to parents, partners
              and siblings.
            </p>
          </div>
        </div>
        <div className="pc-cta-card">
          <h3>If the conversation keeps going the same way</h3>
          <p>
            I am Chris Howard, founder of Lifestyle Interventions in Los Angeles. I hold CADC-III and CCMI-M
            credentials. At some point most families have said everything they can think of. That is usually
            when a prepared conversation, with everyone aligned and treatment arranged in advance, does what
            another private attempt cannot.
          </p>
          <p>
            <a className="pc-cta-btn" href="tel:8668260985">Call 866-826-0985</a>
            <br />
            <a className="pc-cta-btn outline" href="/contact-us/">Request a Confidential Consultation</a>
          </p>
        </div>
        <p className="pc-disclaimer">
          These phrase cards are for educational purposes only and are not medical, legal or clinical advice.
          They do not replace evaluation or treatment by a licensed professional, they do not diagnose any
          condition, and they do not promise any outcome. If you or someone you love is in crisis, call 911,
          or call or text 988. © 2026 Lifestyle Interventions.
        </p>
      </div>
    </main>
  );
}
