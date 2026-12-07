
import { ReactNode } from "react";

type Props = {
  isOpen: boolean;
  children: ReactNode;
  className?: string;
};

export function Collapse({ isOpen, children, className = "" }: Props) {
  // console.log(isOpen);
  return (
    <div
      className={`grid transition-all duration-300 ease-in-out ${
        isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
      } ${className}`}
    >
      <div className="overflow-hidden">{children}</div>
    </div>
  );
}
