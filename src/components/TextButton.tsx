import type { ComponentPropsWithoutRef } from "react"
import { twMerge } from "tailwind-merge"

export const TextButton = (
  props: ComponentPropsWithoutRef<"a"> & {
    color?: "lime" | "cyan" | "violet";
  }
) => {
  const { className, children, color, href, ...rest } = props;

  return (
    <a
      href={href}
      {...rest}
      className={twMerge(
        "text-sm font-heading uppercase font-extrabold tracking-wider transition duration-300",
        "text-fuchsia-500 hover:text-fuchsia-400 hover:drop-shadow-[0_0_10px_#f0abfc]",
        color === "lime" &&
          "text-lime-500 hover:text-lime-400 hover:drop-shadow-[0_0_10px_#bef264]",
        color === "cyan" &&
          "text-cyan-500 hover:text-cyan-400 hover:drop-shadow-[0_0_10px_#22d3ee]",
        color === "violet" &&
          "text-violet-500 hover:text-violet-400 hover:drop-shadow-[0_0_10px_#c084fc]",
        className
      )}
    >
      {children}
    </a>
  );
};
