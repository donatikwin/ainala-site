import { CutCornerButton } from "../components/CutCornerButton";
import { DecorativePattern } from "../components/DecorativePattern";


export const BlogHeroSection = () => {
  return (
    <section className="py-20 overflow-x-clip relative">
      <DecorativePattern />

          <div className="container relative z-10">
            {/* Слоган */}
            <p className="uppercase font-extrabold text-center text-zinc-500 tracking-wider">
              Блог о технологиях
            </p>

            {/* Заголовок */}
            <h1 className="font-heading text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black text-center mt-4 max-w-3xl mx-auto leading-tight break-words">
              ИИ, разработка и автоматизация: <span className="text-fuchsia-500">статьи и советы</span>
            </h1>
            {/* Описание */}
            <p className="text-center text-xl md:text-2xl mt-6 text-zinc-400 max-w-2xl mx-auto">
              Читайте наши материалы, чтобы узнавать о технологиях, привлекать
              трафик и находить новые возможности для вашего бизнеса.
            </p>

            {/* Кнопка */}
            <div className="flex justify-center mt-8">
              <CutCornerButton href="/contact">Оставить заявку</CutCornerButton>
            </div>

            {/* Теги */}
            <div className="mt-12 sm:mt-16 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4 max-w-4xl mx-auto">
              {["ИИ-решения", "Веб-разработка", "Автоматизация", "Чат-боты"].map(
                (item, index) => (
                  <div
                    key={index}
                    className="flex items-center justify-center px-4 py-3 
                               bg-gradient-to-r  to-indigo-500/10 
                               rounded-xl border border-zinc-700/40 shadow-sm
                               hover:from-fuchsia-500/30
                               transition-colors duration-300"
                  >
                    <span className="text-zinc-200 font-semibold text-sm sm:text-base text-center">
                      {item}
                    </span>
                  </div>
                )
              )}
            </div>
            
          </div>
    </section>
  );
};