import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { TextButton } from "../TextButton";

export const ContactPopup = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [showButton, setShowButton] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowButton(true);
    }, 5000);

    return () => clearTimeout(timer);
  }, []);

  const openModal = () => setIsOpen(true);
  const closeModal = () => setIsOpen(false);

  return (
    <>
      <AnimatePresence>
        {showButton && !isOpen && (
          <motion.button
            onClick={openModal}
            className="fixed bottom-6 right-6 w-14 h-14 rounded-full bg-zinc-600 hover:bg-zinc-600/50 text-white flex items-center justify-center shadow-lg z-50 text-2xl"
            aria-label="Связаться с нами"
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0, opacity: 0 }}
            transition={{ type: "spring", stiffness: 300, damping: 20 }}
          >
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="size-10">
              <path strokeLinecap="round" strokeLinejoin="round" d="M8.625 12a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Zm0 0H8.25m4.125 0a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Zm0 0H12m4.125 0a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Zm0 0h-.375M21 12c0 4.556-4.03 8.25-9 8.25a9.764 9.764 0 0 1-2.555-.337A5.972 5.972 0 0 1 5.41 20.97a5.969 5.969 0 0 1-.474-.065 4.48 4.48 0 0 0 .978-2.025c.09-.457-.133-.901-.467-1.226C3.93 16.178 3 14.189 3 12c0-4.556 4.03-8.25 9-8.25s9 3.694 9 8.25Z" />
            </svg>
          </motion.button>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50"
            onClick={closeModal}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.div
              className="bg-zinc-900 rounded-2xl p-6 max-w-md w-full shadow-xl relative"
              onClick={(e) => e.stopPropagation()}
              initial={{ y: -50, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -50, opacity: 0 }}
              transition={{ type: "spring", stiffness: 300, damping: 25 }}
            >
              <button
                onClick={closeModal}
                className="absolute top-3 right-3 text-zinc-400 hover:text-white text-xl font-bold"
              >
                ✕
              </button>

              <h2 className="text-2xl font-bold mb-4 text-white">Оставьте заявку</h2>
              <p className="text-zinc-400 mb-6">Мы свяжемся с вами по номеру телефона</p>

              <form
                name="contact"
                method="POST"
                data-netlify="true"
                className="flex flex-col gap-3"
              >
                <input type="hidden" name="form-name" value="contact" />

                <input
                  type="text"
                  name="name"
                  placeholder="Ваше имя"
                  required
                  className="px-4 py-2 rounded-lg bg-zinc-800 text-white border border-zinc-700 focus:outline-none focus:border-fuchsia-500"
                />
                <input
                  type="tel"
                  name="phone"
                  placeholder="Телефон"
                  required
                  className="px-4 py-2 rounded-lg bg-zinc-800 text-white border border-zinc-700 focus:outline-none focus:border-fuchsia-500"
                />
                <textarea
                  name="message"
                  placeholder="Ваше сообщение"
                  rows={3}
                  className="px-4 py-2 rounded-lg bg-zinc-800 text-white border border-zinc-700 focus:outline-none focus:border-fuchsia-500 resize-none"
                ></textarea>
                  
                <button
                  type="submit"
                  className="mt-4 w-full rounded-md border border-fuchsia-500 px-6 py-2 font-heading font-bold uppercase tracking-wider text-fuchsia-500 transition duration-300  hover:drop-shadow-[0_0_10px_#f0abfc]"
                >
                  Отправить
                </button>

              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
