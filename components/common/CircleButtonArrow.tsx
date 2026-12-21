import { ArrowRight } from "lucide-react";

/** Scale the arrow with its circular container, independently of the label size. */
export default function CircleButtonArrow({ className }: { className?: string }) {
  return <ArrowRight aria-hidden="true" size="65%" strokeWidth={2.5} className={className} />;
}
