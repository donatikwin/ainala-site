import { twMerge } from "tailwind-merge";
import { Card } from "../components/Card";
import { useEffect, useState, useRef } from "react";

import { timelineData } from "../utils/timelineData";

export const FeaturesCardsSection = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const index = Number(entry.target.getAttribute("data-index"));
            setActiveIndex(index);
          }
        });
      },
      { threshold: 0.6 }
    );

    const cards = sectionRef.current?.querySelectorAll(".timeline-card");
    cards?.forEach((card) => observer.observe(card));

    return () => {
      cards?.forEach((card) => observer.unobserve(card));
    };
  }, []);

  return (
    <section ref={sectionRef} className="py-16 md:py-24 overflow-hidden bg-zinc-900">
      <div className="container mx-auto px-4">
        <h2 className="font-heading font-black text-3xl md:text-4xl lg:text-5xl text-center text-white mb-12 md:mb-20">
          Наш процесс создания решений
        </h2>
        <div className="relative">
          <div className="absolute left-1/2 -translate-x-1/2 w-1 bg-zinc-700 h-full rounded-full hidden md:block"></div>
          
          {timelineData.map(({ title, description, icon, color }, index) => (
            <article
              key={title}
              data-index={index}
              className={twMerge(
                "timeline-card relative mb-8 md:mb-12 flex flex-col md:flex-row items-center transition-all duration-500",
                index % 2 === 0 ? "md:flex-row-reverse" : ""
              )}
            >
              {/* Card Content */}
              <div
                className={twMerge(
                  "w-full md:w-5/12 transition-transform duration-500",
                  activeIndex === index ? "scale-100 opacity-100" : "scale-95 opacity-80"
                )}
              >
                <Card
                  className="max-w-md mx-auto"
                  color={color}
                  showButton={false}
                >
                  <div className="flex justify-center -mt-12 md:-mt-16">
                    <span className="text-4xl md:text-5xl">{icon}</span>
                  </div>
                  <h3 className="font-heading font-black text-2xl md:text-3xl mt-8 text-center md:text-left">
                    {title}
                  </h3>
                  <p className="text-base md:text-lg text-zinc-400 mt-4">
                    {description}
                  </p>
                </Card>
              </div>
              {/* Timeline Dot */}
              <div className="hidden md:block absolute left-1/2 -translate-x-1/2">
                <div
                  className={twMerge(
                    "w-4 h-4 rounded-full bg-zinc-500 transition-all duration-300",
                    activeIndex === index && `bg-${color}-500 scale-150`
                  )}
                ></div>
              </div>
            </article>
          ))}

        </div>
      </div>
    </section>
  );
};
