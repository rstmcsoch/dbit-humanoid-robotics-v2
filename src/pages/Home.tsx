import { Dome } from "../lib/ui";
import { Faq, FooterBody, LabStory, Programs, Waitlist } from "../sections/Close";
import { Apps, Compare, Orbit, Stages } from "../sections/Deep";
import { Hero, Marquee, Numbers, Portal, Statement } from "../sections/Intro";
import { Anatomy, Capabilities, DayDial } from "../sections/Showcase";
import { Unboxing } from "../sections/Unboxing";

export default function Home() {
  return (
    <>
      <Hero />
      <Marquee />
      <Statement />

      <Dome from="paper" to="ink">
        <Portal />
      </Dome>
      <Dome from="ink" to="paper">
        <Numbers />
      </Dome>
      <Dome from="paper" to="ink" id="unbox">
        <Unboxing />
      </Dome>
      <Dome from="ink" to="paper">
        <Anatomy />
      </Dome>
      <Dome from="paper" to="ink">
        <Capabilities />
      </Dome>
      <Dome from="ink" to="paper">
        <DayDial />
      </Dome>
      <Dome from="paper" to="ink">
        <Orbit />
      </Dome>
      <Dome from="ink" to="snow">
        <Compare />
      </Dome>
      <Dome from="snow" to="paper">
        <Stages />
      </Dome>
      <Dome from="paper" to="ink">
        <Apps />
      </Dome>
      <Dome from="ink" to="paper">
        <LabStory />
      </Dome>
      <Dome from="paper" to="snow">
        <Programs compact />
      </Dome>
      <Dome from="snow" to="ink" id="waitlist">
        <Waitlist />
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
