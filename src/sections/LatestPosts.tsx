import type { CollectionEntry } from "astro:content";
import { Card } from "../components/Card";
import { Tag } from "../components/Tag";
import { getPostColorFromCategory } from "../utils/postUtils";
import { CutCornerButton } from "../components/CutCornerButton";
import { motion } from "framer-motion";

export const LatestPosts = (props: {
  latestPosts: CollectionEntry<'blog'>[]
}) => {
  const { latestPosts } = props;
  return (
    <section className="py-40">
      <div className="container">
          <div className="max-w-3xl mx-auto">
            <h2 className="font-heading font-black text-4xl md:text-5xl lg:text-6xl text-center ">
              Блог Ainala - автоматизация, ИИ и технологии для бизнеса
            </h2>
            <p className="text-xl lg:text-2xl text-center text-zinc-400 mt-8">
              Свежие статьи об автоматизации бизнес-процессов, внедрении искусственного интеллекта, 
              чат-ботах и веб-разработке. Реальные кейсы, практические советы и вдохновение для роста.
            </p>
          </div>

          <div className="mt-16 md:mt-28 grid grid-cols-1 md:grid-cols-2 gap-8">
            {latestPosts.map(({slug, data: { title, description, category } }, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.5 }}
                transition={{ duration: 0.5, ease: "easeIn" }}
              >
                <Card
                  buttonText="Читать далее"
                  hrefButton={`/blog/${slug}`}
                >
                  <Tag color={getPostColorFromCategory(category)}>{category}</Tag>
                  <h3 className="font-heading font-black text-3xl mt-3">{title}</h3>
                  <p className="text-lg text-zinc-400 mt-6">{description}</p>
                </Card>
              </motion.div>
            ))}
          </div>
          
        <div className="flex justify-center mt-28 md:mt-30">
            <CutCornerButton href={`/blog`} className="px-16">
              Все статьи
            </CutCornerButton>
        </div>

      </div>
    </section>
  )
}