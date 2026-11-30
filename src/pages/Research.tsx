import { img } from "../assets";
import { Dome, Pill } from "../lib/ui";
import { Faq, FooterBody, LabStory, Programs, Waitlist } from "../sections/Close";
import { Orbit } from "../sections/Deep";
import { PageHero } from "./shared";

export default function Research() {
  return (
    <>
      <PageHero
        tag="Research at DBIT"
        lines={["Research that", "survives a kitchen."]}
        lead="Our programmes only count once they work on a wet counter, a rug and a staircase. Six lines of work, one lab at DYPOL LABS, and every result tested on a real robot."
        main={img.lab}
        mainPos="48% 45%"
        sub1={img.hand}
        sub2={img.stockTech}
      >
        <Pill scroll="programs" size="lg">
          See the programmes
        </Pill>
        <Pill scroll="waitlist" size="lg" variant="outline">
          Collaborate with us
        </Pill>
      </PageHero>

      <Dome from="paper" to="snow" id="programs">
        <Programs />
      </Dome>
      <Dome from="snow" to="ink">
        <Orbit />
      </Dome>
      <Dome from="ink" to="paper">
        <LabStory />
      </Dome>
      <Dome from="paper" to="ink" id="waitlist">
        <Waitlist
          title="Work on it with us."
          lead="We partner with universities, clinics and care providers who want to test real chores on a real humanoid. Tell us what you're curious about."
        />
      </Dome>
      <Dome from="ink" to="paper">
        <Faq />
      </Dome>
      <Dome from="paper" to="ink">
        <FooterBody />
      </Dome>
    </>
  );
}
