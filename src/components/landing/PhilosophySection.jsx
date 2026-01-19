import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";

export default function PhilosophySection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="philosophie" className="py-24 md:py-32 bg-[#F5F0E8]">
      <div className="max-w-5xl mx-auto px-6 lg:px-8" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <span className="text-[#C4785C] text-sm tracking-[0.3em] uppercase font-medium">
            Unsere Geschichte
          </span>
          <h2
            className="mt-4 text-4xl md:text-5xl lg:text-6xl font-light text-[#2D2D2D]"
            style={{ fontFamily: "Georgia, serif" }}
          >
            Philosophie
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12 md:gap-16 items-center">
          {/* Image */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative"
          >
            <div className="aspect-[4/5] overflow-hidden">
              <img
                src="https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/user_696531f02664a85e015673f1/637610fc0_Screenshot2026-01-14at212030.png"
                alt="Traditionelles Frühstück"
                className="w-full h-full object-cover"
              />
            </div>
            {/* Decorative frame */}
            <div className="absolute -bottom-4 -right-4 w-full h-full border border-[#D4A574] -z-10" />
          </motion.div>

          {/* Text Content */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="space-y-6"
          >
            <p className="text-lg md:text-xl text-[#2D2D2D]/80 leading-relaxed font-light">
              In Gülays Kitchen bringen wir die Aromen und Traditionen der
              türkischen Region
              <span className="text-[#C4785C] font-medium"> Şanlıurfa </span>
              nach Berlin. Jedes Gericht erzählt eine Geschichte – von
              Familienrezepten, die über Generationen weitergegeben wurden.
            </p>

            <p className="text-lg md:text-xl text-[#2D2D2D]/80 leading-relaxed font-light">
              Unsere Küche ist geprägt von frischen Zutaten, authentischen
              Gewürzen und der Liebe zum Detail. Hier wird noch so gekocht, wie
              es unsere Großmütter taten – mit Herz und Seele.
            </p>

            <p className="text-lg md:text-xl text-[#2D2D2D]/80 leading-relaxed font-light">
              Wir laden Sie ein, Teil unserer Familie zu werden und die Wärme
              der türkischen Gastfreundschaft zu erleben.
            </p>

            {/* Signature */}
            <div className="pt-6">
              <div className="w-16 h-[1px] bg-[#D4A574] mb-4" />
              <p
                className="text-[#C4785C] italic text-lg"
                style={{ fontFamily: "Georgia, serif" }}
              >
                — Gülay Kılıç
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
