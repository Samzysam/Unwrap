import { ChristmasScene } from "@/components/scene/ChristmasScene";
import { ClassicPopUpCard } from "@/components/templates/classic-pop-up/ClassicPopUpCard";
import type { ClassicPopUpCardContent } from "@/components/templates/classic-pop-up/ClassicPopUpCard";

// Mock-only data for visual/interaction testing. This route never reads
// from or writes to the database - see UNWRAP_PROJECT_KNOWLEDGE.md §3 and
// the product spec §6 ("Preview route"): /preview must stay mock-only.
const MOCK_CONTENT: ClassicPopUpCardContent = {
  recipientName: "Alex",
  greeting: "Merry Christmas, Alex!",
  message:
    "Wishing you a season full of warmth, good company, and a little bit of magic.",
  signoff: "With love, Sam",
};

export const metadata = {
  title: "Preview — Classic Pop-up Card | UNWRAP",
  robots: { index: false, follow: false },
};

export default function PreviewPage() {
  return (
    <ChristmasScene>
      <ClassicPopUpCard content={MOCK_CONTENT} />
    </ChristmasScene>
  );
}
