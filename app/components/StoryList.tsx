import type { Story } from "~/content/projects";
import { StoryRow } from "./StoryRow";

export function StoryList({ stories }: { stories: Story[] }) {
  return (
    <div className="stack">
      {stories.map((story) => (
        <StoryRow key={story.heading} heading={story.heading}>
          {story.pick ? (
            <p className="text-[clamp(1.25rem,2vw,1.5rem)] leading-[1.3] font-semibold tracking-[-0.02em]">
              {story.pick}
            </p>
          ) : null}
          {story.body.map((text) => (
            <p key={text} className="text-[clamp(1.125rem,1.6vw,1.25rem)] leading-[1.55]">
              {text}
            </p>
          ))}
        </StoryRow>
      ))}
    </div>
  );
}
