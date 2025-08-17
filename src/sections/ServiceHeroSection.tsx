import React from 'react';
import { DecorativePattern } from '../components/DecorativePattern';
import { CutCornerButton } from '../components/CutCornerButton';

const CodeBracketIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M17.25 6.75 22.5 12l-5.25 5.25m-10.5 0L1.5 12l5.25-5.25m7.5-3-4.5 12" />
  </svg>
);

const CommandLineIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M6.75 7.5 3 12m0 0 3.75 4.5M3 12h18" />
  </svg>
);

const CpuChipIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 3v1.5M4.5 8.25H3m18 0h-1.5M4.5 12H3m18 0h-1.5m-15 3.75H3m18 0h-1.5M8.25 21v-1.5M12 5.25v-1.5m0 15v-1.5m3.75-15H12m0 15h3.75M12 8.25v7.5m3.75-7.5h3.75m-3.75 0V21m-7.5-12.75h7.5m-7.5 0V21" />
  </svg>
);

const services = [
  {
    name: 'Разработка сайтов',
    description: 'От корпоративных порталов и лендингов до сложных веб-приложений.',
    icon: CodeBracketIcon,
  },
  {
    name: 'Чат-боты и скрипты',
    description: 'Автоматизация заявок, рассылок, отчётов и других рутинных задач.',
    icon: CommandLineIcon,
  },
  {
    name: 'Внедрение ИИ и API',
    description: 'Интеграция в единый механизм, который экономит время и увеличивает прибыль.',
    icon: CpuChipIcon,
  },
];

export const ServicesHeroSection = () => {
  return (
    <section className="py-12">

      <DecorativePattern />

      <div className="container mx-auto px-6 py-16 text-center">
        <h1 className="font-heading md:text-6xl lg:text-7xl font-black text-5xl text-white text-center mt-4 max-w-3xl mx-auto relative z-10">
          Ainala: <span className="text-fuchsia-500">IT-студия</span> для роста бизнеса
        </h1>
        <p className="text-center text-xl md:text-2xl mt-6 text-zinc-400 max-w-xl mx-auto relative z-10">
          Создаём сайты, чат-ботов и автоматизацию — от лендингов до ИИ-решений.
        </p>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto mt-12">
          {services.map((service, index) => (
            <div
              key={index}
              className="p-8 rounded-xl bg-zinc-800/40 backdrop-blur-md border border-zinc-700/50 hover:border-fuchsia-500/70 transition-all duration-300 transform hover:scale-105"
            >
              <service.icon className="h-14 w-14 text-fuchsia-500 mx-auto mb-4" />
              <h3 className="font-heading text-2xl font-bold text-white mb-3">{service.name}</h3>
              <p className="text-zinc-400 text-lg">{service.description}</p>
            </div>
          ))}
        </div>
        
        <div className='mt-12'>
          <CutCornerButton href='/contact' className='px-12'>Оставить заявку</CutCornerButton>
        </div>
      </div>
    </section>
  );
};