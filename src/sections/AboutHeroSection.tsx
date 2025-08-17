
import { DecorativePattern } from '../components/DecorativePattern';

export const AboutHeroSection = () => {
  return (
      <section className="py-20">
        <DecorativePattern />

        <div className="container">
          <div className="flex flex-col md:flex-row items-center md:items-start gap-8 md:gap-12">
            {/* Левая колонка: заголовок */}
          <div className="relative flex-1 flex flex-col items-center justify-center text-center md:text-left">
            <h1 className="font-heading text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black text-white leading-tight break-words">
              <span className="text-fuchsia-500">Ainala</span>: кто мы такие?
            </h1>
            
            {/* Блок с кодом */}
            <div className="mt-6 md:mt-8 bg-zinc-900/50 border border-zinc-700 rounded-xl p-4 text-left text-sm font-mono text-zinc-300 shadow-lg backdrop-blur-sm">
              <span className="text-fuchsia-400">return</span> {"{"}
               <br />
               &nbsp;&nbsp;<span className="text-emerald-400">team</span>: <span className="text-yellow-300">'Developers, Designers, Engineers'</span>,
               <br />
               &nbsp;&nbsp;<span className="text-emerald-400">mission</span>: <span className="text-yellow-300">'Turn ideas into digital products'</span>,
               <br />
               &nbsp;&nbsp;<span className="text-emerald-400">stack</span>: [<span className="text-sky-400">'React'</span>, <span className="text-sky-400">'Node.js'</span>, <span className="text-sky-400">'AI'</span>]
               <br />
              {"}"}
            </div>
          </div>

            {/* Разделительная линия */}
              {/* Линия для десктопа */}
            <div className="hidden md:block w-px bg-fuchsia-600 h-96 mx-4" />
              {/* Линия для мобильной версии */}
            <div className="block md:hidden h-px bg-fuchsia-600 w-full" />

            {/* Правая колонка: текст */}
            <div className="flex-1 text-center md:text-left">
              <p className="text-xl md:text-2xl text-zinc-400 leading-relaxed">
                Мы — команда разработчиков, дизайнеров и инженеров, которые превращают идеи в цифровые продукты. 
                Ainala специализируется на создании сайтов, чат-ботов и систем автоматизации, которые помогают бизнесу 
                расти, а людям — получать больше возможностей. Мы работаем на стыке технологий и креатива, создавая 
                решения, которые действительно меняют процессы.
              </p>
            </div>
          </div>
        </div>
      </section>
  );
};
