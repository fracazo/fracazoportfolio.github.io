import type { ReactNode } from "react";
import { CaseStudyLayout } from "@/components/case-study-layout";
import { VodafoneAppIcon } from "@/components/scene-marks";
import { MymixBuilder } from "./mymix-builder";

/**
 * Body of the Vodafone MyMix case study, without the route chrome.
 *
 * Same split as the other studies: the route supplies the breadcrumb,
 * the panel renders the body alone. Facts come from the original 2015-16
 * project artefacts (workshop capture, testing decks, journey PDFs, both
 * prototypes), not from memory.
 */
export function VodafoneMymixContent({
  breadcrumb,
}: {
  breadcrumb?: ReactNode;
} = {}) {
  return (
    <CaseStudyLayout
      icon={<VodafoneAppIcon />}
      client="Vodafone MyMix"
      title="The sponsor wanted sliders. We tested them against buttons."
      contribution="I sketched the first concepts and coded a button prototype with the real price list behind it, so the team could test it against the sponsor’s sliders."
      result="MyMix launched with the buttons and stayed on sale for more than two years. Vodafone named it in its annual results."
      meta={[
        { label: "Role", value: "Senior UX Designer" },
        { label: "Project type", value: "Zero to one" },
        { label: "Platform", value: ["Web", "MyVodafone app"] },
      ]}
      stats={[
        { value: "72", label: "price combinations, made clear in four taps" },
        { value: "2+ yrs", label: "in market" },
      ]}
      chapters={[
        { id: "mm-challenge", label: "72 combinations, one screen" },
        { id: "mm-two-ways", label: "The sponsor wanted sliders" },
        { id: "mm-testing", label: "People kept asking for 1GB" },
        { id: "mm-shipped", label: "What shipped" },
        { id: "mm-learned", label: "A control is a promise" },
      ]}
      hero={
        <div className="cs-hero-phone">
          <img src="/images/vodafone/mymix-hero-phone.webp" width={764} height={1950} alt="The MyMix recharge builder with all four inclusions selected and a $40 price" />
        </div>
      }
    >
      <section className="section case-study-content">
        <div className="case-study-main">
        {breadcrumb}

        <p className="cs-intro">Prepaid customers build their own recharge from a menu of data, voice and international inclusions. Four taps, one price.</p>

        <div className="case-study-section">
            <h2 id="mm-challenge">72 combinations, one phone screen</h2>
          <p>
            Prepaid recharges were fixed combinations. If you wanted more data
            you also paid for voice minutes you never used, and the plan names
            told you nothing about what was inside. The product bet, internally
            called Pick &amp; Mix, was to let customers choose their data,
            voice, international minutes and expiry independently, and see a
            single price for the mix.
          </p>
          <p>
            The pricing reality behind that promise was the first problem. The
            offer sheet worked out to 72 possible combinations across 18 unique
            price points, and every one of them had to make commercial sense.
            We mapped the risks early in a workshop that kept resurfacing the
            same two constraints: most prepaid customers recharge with
            fixed-value vouchers, and no screen can show 72 combinations at
            once.
          </p>
          <img
            src="/images/vodafone/mymix-workshop-postits.webp"
            alt="Post-it wall from the risks workshop, grouped into risks, constraints, technical notes and questions"
          />

          <h3>First sketches</h3>
          <p>
            I started on paper, sketching the recharge entry points and a
            builder where each inclusion is its own control. The paper
            prototype already had the shape the product would ship with: one
            group per inclusion, a running summary, one price.
          </p>
          <img
            src="/images/vodafone/mymix-sketches.webp"
            alt="Pen sketches of the voucher entry screen and the inclusion picker"
            className="img-small"
          />
          <img
            src="/images/vodafone/mymix-paper-prototype.webp"
            alt="Paper prototype of the builder with a printed 2GB selection"
            className="img-small"
          />
        </div>

        <div className="case-study-section">
            <h2 id="mm-two-ways">The sponsor wanted sliders</h2>
            <p>The project’s sponsor had seen build-your-own plans sold with sliders overseas, and was sure customers would find sliding easy. I disagreed. A slider says you can pick any amount, and we had 72 fixed combinations.</p>
            <p>So we made a working prototype of each idea and put both in front of customers.</p>

          <h3>Hypothesis one: sliders</h3>
          <p>
            Four vertical sliders, one per inclusion. It felt tactile and
            expressive, the price updating as you drag. We built it in Axure
            and it demoed well in the office.
          </p>
          <img
            src="/images/vodafone/mymix-slider-default.webp"
            alt="The Axure slider prototype: four vertical sliders for expiry, data, voice and international"
            className="img-small"
          />

          <h3>Hypothesis two: buttons</h3>
            <p>A grid of buttons, one row per inclusion. It was less spectacular in a demo, but it showed what the offer really was: a set of fixed options.</p>
          <p>
            For the test to mean anything the prototype had to enforce the real
            pricing rules, so I coded it in AngularJS with the actual price
            matrix behind it, all 72 combinations. Pick an option and the
            combinations that no longer exist grey out before you can commit to
            them. Until every group has a selection, the price shows the range
            you could still land in.
          </p>
          <img
            src="/images/vodafone/mymix-angular-default.webp"
            alt="The coded AngularJS prototype in the $30 voucher scenario, no options selected"
            className="img-small"
          />

          <h3>Try the test rig</h3>
          <p>
            This is a working model of that rig, rebuilt for this page and
            running the original pricing matrix. Switch hypotheses and
            scenarios, and notice where each one tells you the truth about
            what you can have.
          </p>
          <MymixBuilder />
        </div>

        <div className="case-study-section">
            <h2 id="mm-testing">People kept asking for 1GB</h2>
          <p>
            We ran two rounds of moderated sessions: three prepay customers
            aged 18 to 27 recharging with a voucher and with a credit card,
            then five aged 29 to 60 recharging online with a $30 voucher.
          </p>

          <h3>The sliders promised something the pricing couldn&rsquo;t keep</h3>
          <p>
            The data slider had stops at 500MB and 2GB. Participants dragged
            for the middle, wanting 1GB, because a slider says every position
            is a value. When the handle snapped away, or a combination
            wasn&rsquo;t available at their voucher value, the prototype could
            only apologise:
          </p>
          <img
            src="/images/vodafone/mymix-slider-oops.webp"
            alt="The slider prototype showing an error dialog: the option you have chosen isn't available at this voucher value"
            className="img-small"
          />
          <blockquote>It is unclear what half-way on the slider means</blockquote>
          <blockquote>I find the sliders more difficult to use</blockquote>
          <p>
            Nobody asked the button prototype for 1GB. The same constraint
            that broke the sliders read as a menu of choices when it was drawn
            as buttons, and the greyed-out states did the explaining before
            anyone hit a wall:
          </p>
          <img
            src="/images/vodafone/mymix-angular-selection.webp"
            alt="The coded prototype after two selections, with unavailable options greyed out"
            className="img-small"
          />
          <blockquote>This view instantly tells me what I can and cannot choose</blockquote>
          <blockquote>There is no point showing me options that I cannot have</blockquote>
            <p>A control makes a promise about what’s behind it. A slider promises every value in between.</p>

          <h3>How do you change a sponsor’s mind?</h3>
            <p>The sponsor wasn’t in the sessions. We recorded each one and cut short clips of people struggling with the sliders, so the sponsor could hear it from customers. The sliders were dropped without another debate.</p>

          <h3>The voucher problem no button could fix</h3>
          <p>
            The voucher scenario surfaced a harder problem than the controls.
            A fixed-value voucher fights a build-your-own product: a $30
            voucher often pushed people into a 7-day expiry they didn&rsquo;t
            want, meaning four recharges a month. Around 60 to 70% of
            customers recharged with vouchers, yet only 7.4% of recharges were
            vouchers redeemed online. Our recommendation went beyond the UI:
            delay the launch until wallet functionality could hold a
            voucher&rsquo;s value as credit, so the builder wouldn&rsquo;t be
            boxed in by the voucher&rsquo;s fixed price.
          </p>
          <p>
            Smaller recommendations from the sessions went straight into the
            design: expiry moved to the top of the builder because it
            constrains the most, and a reset control lets people start their
            mix again.
          </p>
        </div>

        <div className="case-study-section">
            <h2 id="mm-shipped">What shipped</h2>
          <p>
            The shipped builder is the button hypothesis with the testing
            recommendations applied. The price panel starts at $0, shows an
            estimated range while the mix is incomplete, and settles on the
            exact price once all four choices are made. The Continue button
            stays faded until the mix is real.
          </p>
          <img
            src="/images/vodafone/mymix-cc-progression.webp"
            alt="Three states of the shipped builder: empty at $0, partial with an estimated $25 to $60 range, complete at $40"
          />
          <p>
            Recharging with a voucher keeps the same builder but works inside
            the voucher&rsquo;s fixed value. Options the voucher can&rsquo;t
            cover grey out as you pick, and a lightbox explains the limit when
            you tap one anyway.
          </p>
          <img
            src="/images/vodafone/mymix-voucher-states.webp"
            alt="Six states of the voucher flow, including greyed-out options and the inclusion limit lightbox"
          />

          <h3>Journeys and handoff</h3>
          <p>
            I documented the end-to-end journeys for both payment paths and
            redlined the components for the build teams across the site and
            the MyVodafone app.
          </p>
          <img
            src="/images/vodafone/mymix-journey-voucher.webp"
            alt="End-to-end express recharge journey with a voucher, from number entry to success"
          />
          <img
            src="/images/vodafone/mymix-journey-cc.webp"
            alt="End-to-end recharge journey with credit card or PayPal, from number entry to success"
          />
          <img
            src="/images/vodafone/mymix-specs-redline.webp"
            alt="Redline spec of the builder with measurements and colour values"
            className="img-small"
          />
          <p>
            The desktop web version keeps the same anatomy at a wider
            measure, so a customer moving between the app and the site never
            relearns the builder.
          </p>
          <img
            src="/images/vodafone/mymix-desktop.webp"
            alt="The desktop web version of the recharge builder"
            className="img-small"
          />
        </div>

        <div className="case-study-section">
          <h3>Launch</h3>
          <figure className="mb-8">
            <img
              src="/images/vodafone/mymix-campaign.webp"
              alt="Vodafone's MyMix launch campaign lockup: Prepaid just got Personal, with a fingerprint as the letter o"
            />
            <figcaption className="img-caption">The launch campaign line, &ldquo;Prepaid just got personal&rdquo;.</figcaption>
          </figure>
          <p>
            MyMix launched on the website and in the MyVodafone app with the
            button builder from testing, and a public selector at
            vodafone.com.au/mymix. Vodafone later singled it out in its annual
            results to the ASX:
          </p>
          <div className="testimonial-list">
            <blockquote className="testimonial">
              <p>
                &ldquo;There has been a strong response to VHA&rsquo;s MyMix
                product which allows prepaid customers to select a level of data
                and call inclusions, and a recharge period of their
                choice.&rdquo;
              </p>
              <footer>
                <cite>Vodafone Hutchison Australia, annual results to the ASX</cite>
              </footer>
            </blockquote>
          </div>
          <p>
            It stayed in market for more than two years, until Vodafone moved
            prepaid to a new plan line.
          </p>
          <p>
            Because retail and care staff would be explaining a product with
            72 answers to &ldquo;what does it cost?&rdquo;, the launch included
            an internal training course built around the same tool customers
            use.
          </p>
          <img
            src="/images/vodafone/mymix-course-tool.webp"
            alt="Vodafone staff training course walking through the MyMix selector tool"
          />
          <img
            src="/images/vodafone/mymix-course-inclusions.webp"
            alt="Vodafone staff training course explaining the four inclusions and what every recharge includes"
          />

        </div>

        <div className="case-study-section">
            <h2 id="mm-learned">A control is a promise</h2>
            <p>I stopped choosing controls by how they look in a demo. The sliders demoed well. They also promised something our prices couldn’t give.</p>
        </div>
        </div>
      </section>
    </CaseStudyLayout>
  );
}
