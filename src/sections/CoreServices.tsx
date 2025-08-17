import { useEffect, useRef, useState } from "react"
import { CutCornerButton } from "../components/CutCornerButton"
import { TextButton } from "../components/TextButton"

const features = [
  {
    icon: "/assets/images/architecture-illustration.svg",
    title: "Архитектура под рост",
    text: "Строим масштабируемые решения, которые не потребуют переделок при росте бизнеса."
  },
  {
    icon: "/assets/images/developer-illustration.svg",
    title: "Интеграция без боли",
    text: "Подключаем новые инструменты к вашим текущим системам без простоя и хаоса."
  },
  {
    icon: "/assets/images/ai-illustration.svg",
    title: "ИИ в помощь",
    text: "Автоматизируем процессы с помощью искусственного интеллекта для экономии времени и ресурсов."
  }
]

export const CoreServices = () => {
  const [visibleItems, setVisibleItems] = useState<number[]>([])

  const itemRefs = useRef<(HTMLDivElement | null)[]>([])

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const index = itemRefs.current.indexOf(entry.target as HTMLDivElement)
            if (index !== -1 && !visibleItems.includes(index)) {
              setVisibleItems((prev) => [...prev, index])
            }
          }
        })
      },
      { threshold: 0.2 }
    )

    itemRefs.current.forEach((el) => el && observer.observe(el))
    return () => observer.disconnect()
  }, [visibleItems])

  return (
<section className="py-24 overflow-x-clip bg-gradient-to-b from-white via-zinc-50 to-white dark:from-zinc-900 dark:via-zinc-800 dark:to-zinc-900">
  <div className="container text-center">
    <h2 className="font-heading font-black text-4xl md:text-5xl lg:text-6xl">
      Решения для автоматизации бизнеса и развития онлайн
    </h2>
    <p className="text-xl lg:text-2xl text-zinc-600 dark:text-zinc-400 mt-6 max-w-3xl mx-auto">
      Мы разрабатываем сайты, чат-ботов и автоматизируем бизнес-процессы с использованием ИИ и современных веб-технологий.
    </p>

    <div className="mt-20 grid gap-16 md:grid-cols-3">
      {features.map((feature, i) => (
        <div
          key={i}
          ref={(el) => (itemRefs.current[i] = el)}
          className={`transition-all duration-700 ease-out transform ${
            visibleItems.includes(i)
              ? "opacity-100 translate-y-0"
              : "opacity-0 translate-y-8"
          }`}
        >
          <img
            loading="lazy"
            decoding="async"
            src={feature.icon}
            alt={feature.title}
            className="mx-auto w-64 h-64 object-contain"
          />
          <h3 className="mt-8 text-2xl font-bold">{feature.title}</h3>
          <p className="mt-4 text-zinc-600 dark:text-zinc-400">{feature.text}</p>
        </div>
      ))}
    </div>

    <div className="mt-20">
        <TextButton href="/services">Узнать больше</TextButton>
    </div>
  </div>
</section>
  )
}
