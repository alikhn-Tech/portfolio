import { Typography } from "@/components/ui";
import {
  CheckCircleIcon,
  ClipboardDocumentListIcon,
  CodeBracketIcon,
  LightBulbIcon,
} from "@heroicons/react/24/solid";
import { SkillCard } from "@/components";

const STEPS = [
  {
    icon: LightBulbIcon,
    title: "1. Free 20-minute audit",
    children:
      "A short call about your business, your website and what takes up your time, so we agree what is worth fixing first.",
  },
  {
    icon: ClipboardDocumentListIcon,
    title: "2. Fixed written quote",
    children:
      "You get a written scope and a fixed price before any work starts. Payment is 50% upfront and 50% on delivery.",
  },
  {
    icon: CodeBracketIcon,
    title: "3. Build in your time zone",
    children:
      "UK clients get live overlap during your working day. US and Canada clients get work done overnight, ready by morning. Australian clients can talk live in their afternoon.",
  },
  {
    icon: CheckCircleIcon,
    title: "4. Handover you own",
    children:
      "Everything is tested, then handed over with simple docs. Your website, automations and ad accounts stay in your name.",
  },
];

export default function Workflow() {
  return (
    <section data-reveal id="how-i-work" className="scroll-mt-24 px-8 py-20">
      <div className="container mx-auto mb-16 text-center">
        <Typography color="blue-gray" className="mb-2 font-bold uppercase">
          Approach
        </Typography>
        <Typography variant="h2" color="blue-gray" className="mb-4">
          How I Work
        </Typography>
        <Typography
          variant="lead"
          className="mx-auto w-full !text-gray-500 lg:w-8/12"
        >
          A clear process for small and mid-sized businesses in the UK, US,
          Canada and Australia: no surprises on price, and you keep full ownership.
        </Typography>
      </div>
      <div className="container mx-auto grid grid-cols-1 gap-y-8 md:grid-cols-2 lg:grid-cols-4">
        {STEPS.map((step) => (
          <SkillCard key={step.title} {...step} />
        ))}
      </div>
    </section>
  );
}
