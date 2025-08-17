import type { ComponentPropsWithoutRef } from "react";
import { twMerge } from "tailwind-merge";

export const CutCornerButton = (
  props: ComponentPropsWithoutRef<"a">
) => {
  const { className, children, ...rest } = props;

  return (
    <a
      className={twMerge(
        "relative overflow-hidden group px-4 py-2 font-extrabold uppercase font-heading text-sm tracking-wide transition-all duration-300 ease-in-out",
        "text-fuchsia-500 hover:text-fuchsia-400 cursor-pointer",
        className
      )}
      {...rest}
    >
      <div className="absolute inset-0 z-0 bg-fuchsia-500/10 group-hover:opacity-20 blur-md transition-all duration-300 pointer-events-none"></div>

      <div
        className="
          absolute inset-0 outline outline-2 -outline-offset-2 outline-fuchsia-500
          [mask-image:linear-gradient(225deg,transparent,transparent_10px,black_10px)]
          transition-all duration-300 ease-in-out
          group-hover:outline-fuchsia-400
          z-10
        "
      />

      <svg
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="absolute top-0 right-0 z-20 text-fuchsia-500 transition-colors duration-300 group-hover:text-fuchsia-400 pointer-events-none"
      >
        <path
          d="M0 1H12.2667L23 11.7333V24"
          stroke="currentColor"
          strokeWidth="2"
        />
      </svg>

      <span className="relative z-20 leading-6">{children}</span>
    </a>
  );
};
