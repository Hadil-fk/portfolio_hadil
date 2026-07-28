import { memo } from "react";
import { SectionTitle } from "../components/SectionTitle";
import { TimelineItem } from "../components/TimelineItem";
import { timeline } from "../data/timeline";

function JourneyImpl() {
  return (
    <section id="journey" className="relative py-24 sm:py-28">
      <div className="mx-auto max-w-5xl px-4">
        <SectionTitle
          eyebrow="Journey"
          title="From first line of C to graduation"
          description="Milestones from the classroom to real projects and international experiences."
        />
        <div className="mt-14 space-y-4">
          {timeline.map((entry, i) => (
            <TimelineItem
              key={entry.year + entry.title}
              entry={entry}
              index={i}
              last={i === timeline.length - 1}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

export const Journey = memo(JourneyImpl);
