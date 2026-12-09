import { memo } from "react";

// Components
import { BrandIcon } from "@/components/common/icons";

const Logo = () => (
  <span className="inline-flex items-center gap-2 font-heading text-heading-4 font-semibold text-foreground">
    <BrandIcon />
    <span>Lingora</span>
  </span>
);

export default memo(Logo);
