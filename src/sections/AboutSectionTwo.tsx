

export const AboutSectionTwo = () => {
  return (
    <section className="relative py-32">
      {/* Фоновый градиент / декор */}
      <div className="absolute inset-0 bg-gradient-to-b from-zinc-950 via-zinc-900 to-zinc-950" />

      <div className="relative container">
        <div className="flex flex-col md:flex-row items-center gap-16">
          {/* Блок с изображением */}
          <div className="flex-1 w-full">
            <div className="relative group">
              <div className="absolute -inset-1 bg-gradient-to-r from-fuchsia-500/40 to-sky-500/40 rounded-2xl blur opacity-60 group-hover:opacity-90 transition duration-500"></div>
              <img
                src="/assets/images/about-team.jpg"
                alt="Команда Ainala"
                className="relative rounded-2xl shadow-2xl border border-zinc-800 object-cover w-full aspect-[4/3]"
              />
            </div>
          </div>

          {/* Текстовый блок */}
          <div className="flex-1 text-center md:text-left">
            <h2 className="font-heading text-4xl sm:text-5xl font-black text-white mb-6 leading-tight">
              Вместе создаём <span className="text-fuchsia-500">будущее</span>
            </h2>
            <p className="text-lg md:text-xl text-zinc-400 leading-relaxed max-w-xl mx-auto md:mx-0">
              В Айнала мы объединяем опыт и креатив, чтобы разрабатывать решения, которые делают жизнь проще 
              и бизнес эффективнее. Мы верим в силу технологий и открыты для идей, которые могут изменить мир.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
