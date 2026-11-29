import {
  Award, BadgeCheck, Cog, CloudLightning, DollarSign, HardHat, Leaf, Scissors,
  ShieldCheck, Sparkles, TreeDeciduous, TreePine, Trees, Truck,
} from "lucide-react";

const icons = {
  Award, BadgeCheck, Cog, CloudLightning, DollarSign, HardHat, Leaf, Scissors,
  ShieldCheck, Sparkles, TreeDeciduous, TreePine, Trees, Truck,
};

export default function Icon({ name, ...props }) {
  const Cmp = icons[name] ?? TreePine;
  return <Cmp aria-hidden="true" {...props} />;
}
