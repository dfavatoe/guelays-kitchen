import React from "react";
import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { MapPin, Clock, Phone, Instagram } from "lucide-react";

export default function VisitSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section
      id="besuch"
      className="py-24 md:py-32 bg-[#2D2D2D] relative overflow-hidden"
    >
      {/* Decorative Pattern */}
      <div className="absolute top-0 left-0 w-64 h-64 bg-[#D4A574]/5 rounded-full -translate-x-1/2 -translate-y-1/2" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-[#D4A574]/5 rounded-full translate-x-1/2 translate-y-1/2" />

      <div className="max-w-6xl mx-auto px-6 lg:px-8 relative" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <span className="text-[#D4A574] text-sm tracking-[0.3em] uppercase font-medium">
            Wir freuen uns auf Sie
          </span>
          <h2
            className="mt-4 text-4xl md:text-5xl lg:text-6xl font-light text-[#F5F0E8]"
            style={{ fontFamily: "Georgia, serif" }}
          >
            Besuchen Sie uns
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12 md:gap-16 items-center">
          {/* Image */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative order-2 md:order-1"
          >
            <div className="aspect-[4/3] overflow-hidden">
              <img
                src="https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/user_696531f02664a85e015673f1/61c55ead2_Screenshot2026-01-14at212008.png"
                alt="Gülays Kitchen Außenansicht"
                className="w-full h-full object-cover"
              />
            </div>
            {/* Decorative frame */}
            <div className="absolute -bottom-4 -left-4 w-full h-full border border-[#D4A574]/30 -z-10" />
          </motion.div>

          {/* Info */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="space-y-8 order-1 md:order-2"
          >
            {/* Address */}
            <div className="flex items-start space-x-4">
              <div className="w-12 h-12 border border-[#D4A574]/30 flex items-center justify-center flex-shrink-0">
                <MapPin className="w-5 h-5 text-[#D4A574]" />
              </div>
              <div>
                <h3 className="text-[#F5F0E8] font-medium mb-1">Adresse</h3>
                <p className="text-[#F5F0E8]/60">
                  Gülays Kitchen
                  <br />
                  Bornholmer Str. 12
                  <br />
                  10439 Berlin
                </p>
              </div>
            </div>

            {/* Opening Hours */}
            <div className="flex items-start space-x-4">
              <div className="w-12 h-12 border border-[#D4A574]/30 flex items-center justify-center flex-shrink-0">
                <Clock className="w-5 h-5 text-[#D4A574]" />
              </div>
              <div>
                <h3 className="text-[#F5F0E8] font-medium mb-1">
                  Öffnungszeiten
                </h3>
                <p className="text-[#F5F0E8]/60">
                  Montag – Freitag: 8:00 – 18:00
                  <br />
                  Samstag: 9:00 – 17:00
                  <br />
                  Sonntag: 10:00 – 16:00
                </p>
              </div>
            </div>

            {/* Contact */}
            <div className="flex items-start space-x-4">
              <div className="w-12 h-12 border border-[#D4A574]/30 flex items-center justify-center flex-shrink-0">
                <Phone className="w-5 h-5 text-[#D4A574]" />
              </div>
              <div>
                <h3 className="text-[#F5F0E8] font-medium mb-1">Kontakt</h3>
                <p className="text-[#F5F0E8]/60">
                  Tel: +49 30 1234 5678
                  <br />
                  info@gulays-kitchen.de
                </p>
              </div>
            </div>

            {/* Instagram CTA */}
            <a
              href="https://www.instagram.com/gulays_kitchen_/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center space-x-3 px-6 py-3 border border-[#D4A574] text-[#D4A574] hover:bg-[#D4A574] hover:text-[#2D2D2D] transition-all duration-300 group"
            >
              <Instagram className="w-5 h-5" />
              <span className="tracking-wide">
                Folgen Sie uns auf Instagram
              </span>
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
