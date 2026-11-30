import { img } from "../assets";
import { Dome, Pill } from "../lib/ui";
import { Faq, FooterBody, Waitlist } from "../sections/Close";
import { Compare } from "../sections/Deep";
import { Anatomy, Capabilities } from "../sections/Showcase";
import { Unboxing } from "../sections/Unboxing";
import { PageHero, SpecSheet } from "./shared";

export default function Robot() {
  return (
    <>
      <PageHero
        tag="DBIT-01 development platform"
        lines={["Built for rooms", "made for people."]}
        lead="172 centimetres, 54 kilograms and a soft, washable body. DBIT-01 is the first full humanoid from DBIT, the robotics company of DYPOL LABS."
        main={img.head}
        mainPos="50% 28%"
        sub1={img.hand}
        sub2={img.joint}
      >
        <Pill scroll="waitlist" size="lg">
          Reserve a unit
        </Pill>
        <Pill scroll="unbox" size="lg" variant="outline">
          Open the box
        </Pill>
      </PageHero>

      <Dome from="paper" to="ink">
        <SpecSheet />
        <Capabilities />
      </Dome>
      <Dome from="ink" to="paper">
        <Anatomy />
      </Dome>
      <Dome from="paper" to="ink" id="unbox">
        <Unboxing />
      </Dome>
      <Dome from="ink" to="paper">
        <Compare />
      </Dome>
      <Dome from="paper" to="ink" id="waitlist">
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
