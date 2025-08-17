export const ContactFormSection = () => {
  return (
    <section id="contact" className="relative py-32 bg-gradient-to-b from-zinc-900 via-zinc-800 to-zinc-900 text-zinc-300 flex flex-col items-center px-4">
      {/* Заголовок */}
      <div className="text-center mb-12 max-w-3xl">
        <h2 className="font-heading font-black text-4xl sm:text-5xl md:text-6xl text-white">
          Оставьте заявку
        </h2>
        <p className="text-lg sm:text-xl mt-4 text-zinc-400">
          Мы свяжемся с вами и поможем воплотить идею в цифровую реальность 🚀
        </p>
      </div>

      {/* Форма с адаптивностью */}
      <form className="flex flex-col gap-6 w-full max-w-2xl bg-zinc-900/80 p-8 rounded-3xl border border-zinc-700 shadow-2xl backdrop-blur-md hover:border-fuchsia-500 transition duration-300">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <input
            type="text"
            placeholder="Ваше имя *"
            className="w-full p-4 rounded-lg border border-zinc-700 bg-zinc-800 text-white placeholder-zinc-500 focus:outline-none focus:ring-2 focus:ring-fuchsia-400 transition"
            required
          />
          <input
            type="email"
            placeholder="Email *"
            className="w-full p-4 rounded-lg border border-zinc-700 bg-zinc-800 text-white placeholder-zinc-500 focus:outline-none focus:ring-2 focus:ring-fuchsia-400 transition"
            required
          />
        </div>
        <input
          type="tel"
          placeholder="Телефон"
          className="w-full p-4 rounded-lg border border-zinc-700 bg-zinc-800 text-white placeholder-zinc-500 focus:outline-none focus:ring-2 focus:ring-fuchsia-400 transition"
        />
        <select className="w-full p-4 rounded-lg border border-zinc-700 bg-zinc-800 text-white focus:outline-none focus:ring-2 focus:ring-fuchsia-400 transition">
          <option>Выберите тип проекта</option>
          <option>Сайт</option>
          <option>Чат-бот</option>
          <option>Автоматизация</option>
        </select>
        <textarea
          placeholder="Расскажите о проекте *"
          rows={4}
          className="w-full p-4 rounded-lg border border-zinc-700 bg-zinc-800 text-white placeholder-zinc-500 focus:outline-none focus:ring-2 focus:ring-fuchsia-400 resize-none transition"
          required
        ></textarea>

        <button
          type="submit"
          className="relative overflow-hidden group px-6 py-2 font-extrabold uppercase font-heading text-sm tracking-wide
                     text-fuchsia-500 hover:text-fuchsia-400 cursor-pointer transition-all duration-300 ease-in-out rounded"
        >
          {/* Фоновый эффект при наведении */}
          <div className="absolute inset-0 z-0 bg-fuchsia-500/10 group-hover:opacity-20 blur-md transition-all duration-300 pointer-events-none"></div>

          {/* Outline с эффектом при наведении */}
          <div
            className="absolute inset-0 outline outline-2 -outline-offset-2 outline-fuchsia-500
                       transition-all duration-300 ease-in-out group-hover:outline-fuchsia-400 z-10"
          />

          <span className="relative z-20">Отправить заявку</span>
        </button>
      </form>
    </section>
  );
};
