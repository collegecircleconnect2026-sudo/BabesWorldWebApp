import LessonTabs from "@/components/LessonTabs";
import SectionHeading from "@/components/SectionHeading";
import { site } from "@/config/site";
import { getLesson } from "@/data/lessons";
import { worlds } from "@/data/worlds";

/**
 * Which lessons get a tab in this section (every other lesson opens from the
 * map). Use world ids from `src/data/worlds.ts`.
 */
const featuredWorldIds = ["feeling-forest", "decision-delta", "helping-harbor"];

/**
 * Shows the featured lessons inline on the page (the same viewer the map
 * pop-up uses). Lessons are members-only: visitors see a lock screen until
 * they enter an access key.
 */
export default function LessonSection() {
  const featured = worlds.filter((world) => featuredWorldIds.includes(world.id));
  const entries = featured.flatMap((world) => {
    const lesson = getLesson(world.lessonId);
    return lesson ? [{ worldName: world.name, icon: world.icon, lesson }] : [];
  });

  // Nothing to show if no world has a lesson yet.
  if (entries.length === 0) return null;

  return (
    <section
      id={site.sections.lesson.id}
      aria-labelledby="lesson-heading"
      className="bg-cream-deep px-4 py-20 sm:py-28"
    >
      <div className="mx-auto max-w-3xl">
        <SectionHeading
          id="lesson-heading"
          eyebrow={`🔒 Members-only lessons · ${worlds.filter((w) => w.lessonId).length} stops on the map`}
          title={site.sections.lesson.title}
          intro={site.sections.lesson.intro}
        />
        <div className="mt-10">
          <LessonTabs entries={entries} />
        </div>
      </div>
    </section>
  );
}
