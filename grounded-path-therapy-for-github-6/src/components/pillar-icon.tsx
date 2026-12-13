import { Heart, Leaf, Mountain, Sun } from "lucide-react";

const icons = {
  leaf: Leaf,
  heart: Heart,
  mountains: Mountain,
  sun: Sun,
} as const;

export function PillarIcon({
  name,
  className,
}: {
  name: keyof typeof icons;
  className?: string;
}) {
  const Icon = icons[name];
  return <Icon className={className} strokeWidth={1.6} aria-hidden />;
}
