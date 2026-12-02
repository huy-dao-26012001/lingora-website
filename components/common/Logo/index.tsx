import { memo } from "react";

// Components
import Heading from "../Heading";
import { BrandIcon } from "@/components/common/icons";

// Constants
import { HeadingElement, HeadingSizes } from "@/constants/components";

const Logo = () => (
  <Heading as={HeadingElement.Heading1} size={HeadingSizes.Heading4}>
    <span className="flex items-center gap-2">
      <BrandIcon />
      Lingora
    </span>
  </Heading>
);

export default memo(Logo);
