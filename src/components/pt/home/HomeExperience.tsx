import type { ReactNode } from "react";
import { FinalInvite } from "./FinalInvite";
import { Hero } from "./Hero";
import { Method } from "./Method";
import { PillarStory } from "./PillarStory";
import { display } from "./fonts";
import styles from "./shell.module.css";

export function HomeExperience({ proof }: { proof?: ReactNode }) {
  return (
    <div className={`${display.variable} ${styles.page}`} data-experience="technology-in-motion">
      <Hero />
      <PillarStory />
      <Method />
      {proof}
      <FinalInvite />
    </div>
  );
}
