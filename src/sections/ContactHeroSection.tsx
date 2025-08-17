import { CutCornerButton } from "../components/CutCornerButton";
import { DecorativePattern } from "../components/DecorativePattern";

export const ContactHeroSection = () => {
  return (
    <section className="py-24">
      <DecorativePattern />

      <div className="container relative z-10 text-center">
        {/* Слоган */}
        <p className="uppercase font-extrabold text-zinc-500 tracking-wider">
          Свяжитесь с нами
        </p>

        {/* Заголовок */}
        <h1 className="font-heading text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black mt-4 max-w-4xl mx-auto leading-tight text-white">
          Оставьте заявку - <span className="text-fuchsia-400">мы свяжемся</span> с вами
        </h1>

        {/* Описание */}
        <p className="text-lg md:text-xl mt-6 text-zinc-400 max-w-2xl mx-auto">
          У вас есть проект или идея? Мы поможем превратить её в реальность. Просто оставьте заявку — и мы ответим в ближайшее время.
        </p>

        {/* Кнопка */}
        <div className="flex justify-center mt-10">
          <CutCornerButton href="#contact">
            Оставить заявку
          </CutCornerButton>
        </div>
      </div>
    </section>
  );
};
