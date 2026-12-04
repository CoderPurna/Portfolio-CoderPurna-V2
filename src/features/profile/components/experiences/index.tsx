import React from "react";

import { EDUCATION, EXPERIENCES } from "../../data/experiences";
import { Panel, PanelHeader, PanelTitle } from "../panel";
import { PanelTitleCopy } from "../panel-title-copy";
import { ExperienceItem } from "./experience-item";

export function Experiences({ education = false }: { education?: boolean }) {
  const id = education ? "education" : "experience";
  const entries = education ? EDUCATION : EXPERIENCES;

  return (
    <Panel id={id}>
      <PanelHeader>
        <PanelTitle>
          <a href={`#${id}`}>{education ? "Education" : "Experience"}</a>
          <PanelTitleCopy id={id} />
        </PanelTitle>
      </PanelHeader>

      <div className="pr-2 pl-4">
        {entries.map((experience) => (
          <ExperienceItem key={experience.id} experience={experience} />
        ))}
      </div>
    </Panel>
  );
}
