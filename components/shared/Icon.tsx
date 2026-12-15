import {
  Sun, Users, Sprout, Heart, Thermometer, Droplet, Cookie, Waves, Moon, Camera, PawPrint, Leaf,
  TreeDeciduous, Flower2, Sofa, House, IceCreamCone, Binoculars, Snowflake, Bone, Compass, Footprints,
  type LucideProps,
} from "lucide-react";

/** Maps serialisable icon names (used in /data) to Lucide components. */
const map = {
  Sun, Users, Sprout, Heart, Thermometer, Droplet, Cookie, Waves, Moon, Camera, PawPrint, Leaf,
  TreeDeciduous, Flower2, Sofa, House, IceCreamCone, Binoculars, Snowflake, Bone, Compass, Footprints,
};
export type IconKey = keyof typeof map;

export default function Icon({ name, ...props }: { name: IconKey } & LucideProps) {
  const C = map[name];
  return <C strokeWidth={1.4} aria-hidden="true" {...props} />;
}
