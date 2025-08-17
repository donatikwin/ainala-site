import { useEffect, useState } from "react";
import { CutCornerButton } from "../components/CutCornerButton";
import { twMerge } from "tailwind-merge";
import { AnimatePresence, motion } from "framer-motion";

import { navLinks } from "../utils/navLinks";
import { Logo } from "../components/Logo";

const getCurrentPath = () => {
  if (typeof window !== "undefined") {
    return window.location.pathname;
  }
  return "/";
};

export const HeaderSection = () => {
  const [isOpen, setIsOpen] = useState(false);
  const currentPath = getCurrentPath();

  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "auto";
  }, [isOpen]);

  return (
    <>
      <header className="sticky top-0 z-40 bg-zinc-900/50 backdrop-blur-lg">
        <div className="container">
          <div className="flex justify-between items-center h-24 md:h-28">
              <Logo />
            <div className="flex gap-4 items-center">
              <CutCornerButton href="/contact#contact" className="hidden md:inline-flex">Оставить заявку</CutCornerButton>

              {/* menu button */}
              <div
                className="size-10 relative cursor-pointer"
                onClick={() => setIsOpen((curr) => !curr)}
              >
                <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
                  <div
                    className={twMerge(
                      "w-5 h-0.5 bg-zinc-300 -translate-y-1 transition-all duration-500",
                      isOpen && "translate-y-0 rotate-45"
                    )}
                  />
                </div>
                <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
                  <div
                    className={twMerge(
                      "w-5 h-0.5 bg-zinc-300 translate-y-1 transition-all duration-500",
                      isOpen && "translate-y-0 -rotate-45"
                    )}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed size-full top-0 left-0 z-30 bg-zinc-900"
          >
            <div className="absolute inset-2 rounded-md bg-zinc-800 mt-24 md:mt-28 z-0">
              <div className="h-full flex justify-center items-center">
                <nav className="flex flex-col items-center gap-12 md:gap-14">

                    {navLinks.map(({ title, href }, index) => {
                      const isActive =
                        href === "/"
                          ? currentPath === "/"
                          : currentPath.startsWith(href + "/") || currentPath === href;
                    
                      return (
                        <a key={index} href={href}>
                          <span
                            className={twMerge(
                              "text-4xl font-heading font-black transition duration-300",
                              isActive
                                ? "text-zinc-100 underline"
                                : "text-zinc-400 hover:text-zinc-200"
                            )}
                          >
                            {title}
                          </span>
                        </a>
                      );
                    })}

                </nav>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
