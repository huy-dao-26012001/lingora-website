import { memo } from "react";
import type { ElementType, HTMLAttributes, ReactNode } from "react";

interface IContainerProps extends HTMLAttributes<HTMLElement> {
  as?: ElementType;
  children: ReactNode;
  className?: string;
}

const Container = ({
  as: Component = "div",
  children,
  className = "",
  ...props
}: IContainerProps) => {
  return (
    <Component className={`mx-auto w-full max-w-360 px-6 md:px-8 xl:px-20 ${className}`} {...props}>
      {children}
    </Component>
  );
};

export default memo(Container);
