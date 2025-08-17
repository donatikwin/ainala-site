import { CutCornerButton } from "../components/CutCornerButton";
import { DecorativePattern } from "../components/DecorativePattern";

export const CallToAction = () => {
  return (
    <section className="relative py-60 overflow-hidden">
      <DecorativePattern />
      {/* Контент */}
      <div className="relative container text-center z-10">
        <h2 className="font-heading font-black text-4xl md:text-5xl lg:text-6xl leading-tight text-white">
          Готовы <span className="text-fuchsia-400">начать проект?</span>
        </h2>
        <p className="text-lg md:text-xl text-zinc-400 mt-8 max-w-2xl mx-auto">
          Ваши конкуренты уже в <span className="text-fuchsia-400">онлайне</span>. Хотите{" "}
          <span className="text-fuchsia-400">обогнать</span> их? Запустим проект{" "}
          <span className="text-fuchsia-400">быстрее</span>, чем вы успеете допить кофе.
        </p>

        <div className="mt-12">
          <CutCornerButton
            href="/contact"
            className="transform transition-transform duration-300 hover:scale-105 hover:shadow-lg"
          >
            Оставить заявку
          </CutCornerButton>
        </div>
      </div>
    </section>
  );
};
