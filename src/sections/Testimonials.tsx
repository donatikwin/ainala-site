import { twMerge } from "tailwind-merge";
import { motion } from "framer-motion";

type Testimonial = {
  text: string;
  name: string;
  title: string;
  avatarImage: string;
};


const testimonials: Testimonial[] = [
  {
    text: `Команда Ainala превзошла все ожидания. Наш новый сайт не только красивый, но и принёс реальные результаты — продажи выросли на 60%!`,
    name: 'Ольга Волкова',
    title: 'CEO, TechStart',
    avatarImage: 'https://placehold.co/128x128/18181b/a1a1aa?text=ОВ'
  },
  {
    text: `Чат-бот от Ainala автоматизировал нашу поддержку. Теперь клиенты получают ответы 24/7, а мы экономим время и ресурсы.`,
    name: 'Андрей Никитин',
    title: 'Marketing Director, Fashion Plus',
    avatarImage: 'https://placehold.co/128x128/18181b/a1a1aa?text=АН'
  },
  {
    text: `Профессиональный подход на каждом этапе. Соблюдали сроки, прислушивались к пожеланиям и создали именно то, что нужно было.`,
    name: 'Михаил Кузнецов',
    title: 'Founder, GreenTech',
    avatarImage: 'https://placehold.co/128x128/18181b/a1a1aa?text=МК'
  },
];


export const Testimonials = () => {
  return (

    <section className="py-24">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
            <h2 className="font-heading font-black text-4xl md:text-5xl lg:text-6xl leading-tight text-white">Что говорят наши клиенты</h2>
            <p className="text-lg md:text-xl text-zinc-400 mt-6 max-w-xl mx-auto">Мы гордимся работой, которую делаем</p>
        </div>
      
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial, testimonialIndex) => (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.5 }}
              transition={{ duration: 0.5, ease: "easeIn" }}
              key={testimonialIndex} 
              className={twMerge(
                "flex flex-col gap-6 bg-zinc-800 p-8 rounded-xl ring-1 ring-zinc-700/50",
                testimonialIndex === 2 && 'md:hidden lg:block'
              )}
            >

                <blockquote className="flex-grow">
                  <p className="text-lg text-zinc-300 leading-relaxed">
                    &ldquo;{testimonial.text}&rdquo;
                  </p>
                </blockquote>


                <cite className="mt-auto block pt-6 border-t border-zinc-700">
                  <div className="flex gap-4 items-center">
                    <div>
                      <div 
                        className="size-12 rounded-full bg-cover bg-center ring-1 ring-zinc-600"
                        style={{
                          backgroundImage: `url(${testimonial.avatarImage})`
                        }}
                      ></div>
                    </div>
                    <div className="not-italic">

                      <div className="text-base font-semibold text-zinc-100">
                        {testimonial.name}
                      </div>
                      {/* Должность более приглушенная */}
                      <div className="text-sm text-zinc-400">
                        {testimonial.title}
                      </div>
                    </div>
                  </div>
                </cite>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}