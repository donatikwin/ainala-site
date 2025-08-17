import React from 'react';

const CodeBracketIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M17.25 6.75 22.5 12l-5.25 5.25m-10.5 0L1.5 12l5.25-5.25m7.5-3-4.5 12" />
  </svg>
);

const CogIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12a7.5 7.5 0 0015 0m-15 0a7.5 7.5 0 1115 0m-15 0H3m16.5 0H21m-1.5 0H12m-8.457 3.043l1.845.021m-4.338-5.338l1.845.021m12.96-1.683l1.845.021m-4.338 5.338l1.845.021M3 12h1.5m15 0h1.5m-1.5 0H12m0 0H4.5" />
  </svg>
);

const SparklesIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M9.75 3.104v5.714a2.25 2.25 0 01-.659 1.591L5 14.5M9.75 3.104c-.251.023-.501.05-.75.082m.75-.082a24.301 24.301 0 014.5 0m0 0v5.714c0 .597.237 1.17.659 1.591L19.8 15.3M14.25 3.104c.251.023.501.05.75.082M19.8 15.3l-1.57.393A9.065 9.065 0 0112 15a9.065 9.065 0 00-6.23-.693L5 14.5m14.8.8l1.402 1.402c1.232 1.232.65 3.318-1.067 3.611A48.309 48.309 0 0112 21c-2.773 0-5.491-.235-8.135-.582-1.718-.293-2.3-2.379-1.067-3.61L5 14.5" />
  </svg>
);

const ArrowPathIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M16.023 9.348h4.992v-.001M2.985 19.644v-4.992m0 0h4.992m-4.993 0l3.181 3.183a8.25 8.25 0 0013.803-3.7M4.031 9.865a8.25 8.25 0 0113.803-3.7l3.181 3.182m0-4.991v4.99" />
  </svg>
);

const sections = [
  {
    title: 'Кто мы такие',
    description: 'Ainala — это IT-студия, которая создаёт цифровые решения, автоматизирует процессы и внедряет современные технологии для вашего бизнеса. Мы не просто разрабатываем сайт или инструмент и отпускаем его в “свободное плавание”. Если вы обращаетесь к нам, мы остаёмся с вами на каждом этапе: от разработки до внедрения, сопровождения и доработки.',
    icon: CodeBracketIcon,
  },
  {
    title: 'Что мы делаем',
    description: 'Разработка сайтов любых направлений — от корпоративных и лендингов до сложных веб-приложений. Создание чат-ботов и скриптов — автоматизация заявок, рассылок, отчётов и других рутинных задач. Внедрение ИИ, API и баз данных — всё соединено в единый рабочий механизм, который экономит время и увеличивает прибыль. Автоматизация процессов — ваша рутина становится автоматической, а вы фокусируетесь на развитии бизнеса.',
    icon: CogIcon,
  },
  {
    title: 'Как мы работаем',
    description: 'Изучаем ваш бизнес — выявляем узкие места и разрабатываем стратегию: от структуры сайта до логики автоматизации. Готовим фундамент под результат — системы строятся так, чтобы сразу работать на эффективность. Архитектура под рост — масштабируемые решения, которые не потребуют переделок при расширении бизнеса. Интеграция без боли — подключаем новые инструменты к текущим системам без простоев и хаоса. ИИ в помощь — автоматизация процессов с помощью искусственного интеллекта для экономии времени и ресурсов.',
    icon: ArrowPathIcon,
  },
  {
    title: 'Наш подход',
    description: 'Мы создаём цифровую инфраструктуру, которая растёт вместе с вашим бизнесом. Новые товары, клиенты и направления внедряются без падений эффективности. Мы строим решения, которые работают на результат уже с первого дня и сопровождаем вас на каждом этапе развития.',
    icon: SparklesIcon,
  },
  {
    title: 'Итог',
    description: 'Ainala — это IT-студия полного цикла: мы разрабатываем, внедряем, автоматизируем и поддерживаем. Всё, что нужно для того, чтобы ваш бизнес работал эффективно и масштабировался без лишних проблем.',
    icon: null, // No icon for summary
  },
];

export const ServicesDetailsSection = () => {
  return (
    <section className="relative py-20 bg-zinc-900 text-zinc-300">
      <div className="container mx-auto px-6">
        <h2 className="font-heading md:text-5xl lg:text-6xl font-black text-4xl text-center text-white mb-16 max-w-2xl mx-auto">
          От идеи до внедрения: <span className="text-fuchsia-500">наши решения в действии</span>
        </h2>

        <div className="space-y-20">
          {sections.map((section, index) => {
            const isEven = index % 2 === 0;
            const hasIcon = !!section.icon;
            return (
              <div
                key={index}
                className={`flex flex-col md:flex-row items-center gap-8 md:gap-16 ${
                  !isEven ? 'md:flex-row-reverse' : ''
                }`}
              >
                {hasIcon && (
                  <div className="flex-shrink-0 relative w-24 h-24 md:w-28 md:h-28 bg-zinc-800/30 rounded-full flex items-center justify-center border border-fuchsia-500/30 shadow-lg">
                    <section.icon className="h-12 w-12 text-fuchsia-500" />
                  </div>
                )}

                <div className="flex-grow bg-zinc-800/30 p-6 md:p-10 rounded-2xl backdrop-blur-sm">
                  <h3 className="font-heading text-3xl font-bold text-zinc-200 mb-4 relative inline-block">
                    {section.title}
                    <span className="absolute -bottom-1 left-0 w-12 h-1 bg-fuchsia-500 rounded-full"></span>
                  </h3>
                  <p className="text-lg text-zinc-200 leading-relaxed">{section.description}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};