import React from "react";
import { twMerge } from "tailwind-merge";

interface Props {
  className?: string;
  as?: React.ElementType;
  children?: React.ReactNode;
}

function Container({ className, as: Component = "div", children }: Props) {
  return (
    <Component
      className={twMerge("container mx-auto px-4 sm:px-6 lg:px-8", className)}
    >
      {children}
    </Component>
  );
}

export default Container;
