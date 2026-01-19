import { useState } from "react";
import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";

const menuCategories = [
  { id: "fruehstueck", name: "Frühstück" },
  { id: "hauptgerichte", name: "Hauptgerichte" },
  { id: "meze", name: "Meze & Vorspeisen" },
  { id: "backwaren", name: "Backwaren" },
];

const menuItems = {
  fruehstueck: [
    {
      name: "Türkisches Frühstück",
      description:
        "Traditionelles Frühstück mit Sucuk, Eiern, Käse, Oliven, Tomaten, Gurken und frischem Brot",
      price: "14,90",
    },
    {
      name: "Menemen",
      description:
        "Türkisches Rührei mit Tomaten, Paprika und Gewürzen in der Pfanne serviert",
      price: "11,90",
    },
    {
      name: "Sucuklu Yumurta",
      description: "Gebratene Sucuk-Wurst mit Spiegeleiern und frischem Salat",
      price: "12,90",
    },
    {
      name: "Frühstücksteller Gülay",
      description:
        "Hausgemachtes Frühstück mit saisonalen Spezialitäten und frisch gebackenem Brot",
      price: "16,90",
    },
  ],
  hauptgerichte: [
    {
      name: "Lahmacun",
      description:
        "Hauchdünner Teigfladen mit würzigem Hackfleisch, Tomaten und frischen Kräutern",
      price: "8,90",
    },
    {
      name: "Pide mit Käse",
      description: "Türkisches Fladenbrot gefüllt mit geschmolzenem Käse",
      price: "10,90",
    },
    {
      name: "Pide mit Sucuk",
      description: "Fladenbrot mit türkischer Knoblauchwurst und Käse",
      price: "12,90",
    },
    {
      name: "Köfte Teller",
      description:
        "Hausgemachte gegrillte Hackfleischbällchen mit Reis und Salat",
      price: "14,90",
    },
  ],
  meze: [
    {
      name: "Hummus",
      description: "Cremiger Kichererbsen-Dip mit Tahini, Zitrone und Olivenöl",
      price: "6,90",
    },
    {
      name: "Cacık",
      description: "Erfrischender Joghurt-Dip mit Gurken, Knoblauch und Minze",
      price: "5,90",
    },
    {
      name: "Ispanak Meze",
      description: "Spinat mit Joghurt und Gewürzen nach Art des Hauses",
      price: "7,90",
    },
    {
      name: "Ezme",
      description: "Pikante Paste aus Tomaten, Paprika und frischen Kräutern",
      price: "6,90",
    },
  ],
  backwaren: [
    {
      name: "Simit",
      description: "Traditioneller türkischer Sesamring, frisch gebacken",
      price: "2,50",
    },
    {
      name: "Börek",
      description: "Blätterteiggebäck gefüllt mit Schafskäse und Kräutern",
      price: "4,90",
    },
    {
      name: "Pogaça",
      description: "Weiches türkisches Gebäck mit verschiedenen Füllungen",
      price: "3,50",
    },
    {
      name: "Baklava",
      description: "Traditionelles Dessert mit Pistazien und Honigsirup",
      price: "4,90",
    },
  ],
};

export default function MenuSection() {
  const [activeCategory, setActiveCategory] = useState("fruehstueck");
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="menu" className="py-24 md:py-32 bg-[#2D2D2D]">
      <div className="max-w-6xl mx-auto px-6 lg:px-8" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <span className="text-[#D4A574] text-sm tracking-[0.3em] uppercase font-medium">
            Unsere Spezialitäten
          </span>
          <h2
            className="mt-4 text-4xl md:text-5xl lg:text-6xl font-light text-[#F5F0E8]"
            style={{ fontFamily: "Georgia, serif" }}
          >
            Menü
          </h2>
        </motion.div>

        {/* Category Tabs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="flex flex-wrap justify-center gap-2 md:gap-4 mb-12"
        >
          {menuCategories.map((category) => (
            <button
              key={category.id}
              onClick={() => setActiveCategory(category.id)}
              className={`px-5 py-2.5 text-sm md:text-base tracking-wide transition-all duration-300 border ${
                activeCategory === category.id
                  ? "bg-[#D4A574] text-[#2D2D2D] border-[#D4A574]"
                  : "bg-transparent text-[#F5F0E8]/70 border-[#F5F0E8]/20 hover:border-[#D4A574] hover:text-[#D4A574]"
              }`}
            >
              {category.name}
            </button>
          ))}
        </motion.div>

        {/* Menu Items */}
        <motion.div
          key={activeCategory}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="grid md:grid-cols-2 gap-6 md:gap-8"
        >
          {menuItems[activeCategory].map((item, index) => (
            <motion.div
              key={item.name}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group p-6 border border-[#F5F0E8]/10 hover:border-[#D4A574]/40 transition-all duration-300"
            >
              <div className="flex justify-between items-start mb-3">
                <h3 className="text-lg md:text-xl text-[#F5F0E8] font-medium group-hover:text-[#D4A574] transition-colors">
                  {item.name}
                </h3>
                <span className="text-[#D4A574] font-light text-lg ml-4 whitespace-nowrap">
                  {item.price} €
                </span>
              </div>
              <p className="text-[#F5F0E8]/60 text-sm md:text-base leading-relaxed">
                {item.description}
              </p>
            </motion.div>
          ))}
        </motion.div>

        {/* Note */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="text-center text-[#F5F0E8]/40 text-sm mt-12"
        >
          Alle Preise inkl. MwSt. · Tagesaktuelle Spezialitäten auf Anfrage
        </motion.p>
      </div>
    </section>
  );
}
