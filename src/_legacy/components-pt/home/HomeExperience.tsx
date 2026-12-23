import type { ReactNode } from "react";
import { AutomationChapter } from "./AutomationChapter";
import { CommercialChapter } from "./CommercialChapter";
import { FinalInvite } from "./FinalInvite";
import { Hero } from "./Hero";
import { HomeMotion } from "./HomeMotion";
import { Method } from "./Method";
import { Pillars } from "./Pillars";
import { PresenceChapter } from "./PresenceChapter";

export function HomeExperience({ proof }: { proof?: ReactNode }) {
  return (
    <HomeMotion>
      <Hero />
      <Pillars />
      <CommercialChapter />
      <AutomationChapter />
      <PresenceChapter />
      <Method />
      {proof}
      <FinalInvite />
    </HomeMotion>
  );
}
