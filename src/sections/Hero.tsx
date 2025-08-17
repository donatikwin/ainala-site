import { useRef } from "react";
import { CutCornerButton } from "../components/CutCornerButton";
import { Hexagon } from "../components/Hexagon";
import { motion } from "framer-motion";
import { DecorativePattern } from "../components/DecorativePattern";

export const HeroSection = () => {
  const icosahedronRef = useRef(null);

  return (
    <section className="py-20 overflow-x-clip relative">
      <DecorativePattern />
      <div className="container relative z-10">
        <p className="uppercase font-extrabold text-center text-zinc-500 tracking-wider relative z-10">
          Web. AI. Автоматизация.
        </p>
        <h1 className="font-heading md:text-6xl lg:text-7xl font-black text-5xl text-center mt-4 max-w-3xl mx-auto relative z-10">
          Умные решения для<br />бизнеса и стартапов
        </h1>
        <p className="text-center text-xl md:text-2xl mt-6 text-zinc-400 max-w-xl mx-auto relative z-10">
          Делаем сайты, чат-ботов, автоматизируем процессы — от лендингов до нейросетей.
        </p>
        
        <div className="flex justify-center mt-10">
          <CutCornerButton href="/contact" className="px-10">Оставить заявку</CutCornerButton>
        </div>

        <div className="flex justify-center mt-24 relative z-0">
          <div className="inline-flex relative z-0">
            <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-0">
              <Hexagon className="size-[600px] sm:size-[800px] md:size-[1000px]" size={1000} />
            </div>

            <motion.div
              className="inline-flex relative"
              ref={icosahedronRef}
              animate={{
                rotate: [0, 360],
                scale: [1, 1.03, 1],
              }}
              transition={{
                rotate: { duration: 18, ease: "linear", repeat: Infinity },
                scale: { duration: 3, ease: "easeInOut", repeat: Infinity },
              }}
              style={{
                filter: "drop-shadow(0 0 30px rgba(236, 72, 153, 0.3))",
              }}
            >
              <img
                src="/assets/images/icosahedron.png"
                alt="icosahedron 3D Image"
                className="w-[200px] sm:w-[350px] md:w-[450px]"
              />
            </motion.div>
          </div>
        </div>

        <div className="flex justify-center flex-col items-center mt-40 md:mt-80 gap-4">
          <div className="h-10 w-5 outline outline-[6px] outline-fuchsia-500/10 inline-flex justify-center pt-2 rounded-full">
            <motion.div
              animate={{ translateY: 12, opacity: 0.2 }}
              transition={{ duration: 2, ease: "linear", repeat: Infinity, repeatType: "loop" }}
              className="h-3 w-1 bg-fuchsia-500 rounded-full"
            />
          </div>

          <p className="uppercase text-zinc-500 font-extrabold text-sm tracking-wider">
            Узнай больше ниже
          </p>
        </div>
      </div>
    </section>
  );
};