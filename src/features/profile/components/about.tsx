import { fontProfile } from "@/lib/fonts";

import { HelloTitle } from "./hero-intro/hello-title";
import { RichBio } from "./hero-intro/rich-bio";
import { Panel, PanelContent, PanelHeader } from "./panel";

export function About() {
  return (
    <Panel id="about" aria-label="About" className={fontProfile.className}>
      <PanelHeader className="py-0">
        <HelloTitle className="text-3xl/9 font-bold tracking-normal" />
      </PanelHeader>

      <PanelContent>
        <RichBio />
      </PanelContent>
    </Panel>
  );
}
