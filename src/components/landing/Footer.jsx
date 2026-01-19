import { Instagram, MapPin, Clock, ArrowUp } from "lucide-react";

const navLinks = [
  { name: "Home", href: "#home" },
  { name: "Philosophie", href: "#philosophie" },
  { name: "Menü", href: "#menu" },
  { name: "Galerie", href: "#galerie" },
  { name: "Besuch", href: "#besuch" },
];

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const scrollToSection = (href) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <footer id="kontakt" className="bg-[#1A1A1A] text-[#F5F0E8]">
      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-16 md:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 md:gap-8">
          {/* Logo & About */}
          <div className="lg:col-span-1">
            <img
              src="https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/user_696531f02664a85e015673f1/0a2fcbcdb_LogoGulaysKitchen.png"
              alt="Gülays Kitchen"
              className="h-20 w-20 object-contain mb-4"
            />
            <p className="text-[#F5F0E8]/50 text-sm leading-relaxed">
              Authentische türkische Küche aus der Region Şanlıurfa, mitten in
              Berlin.
            </p>
          </div>

          {/* Navigation */}
          <div>
            <h4 className="text-[#D4A574] text-sm tracking-wider uppercase mb-6">
              Navigation
            </h4>
            <ul className="space-y-3">
              {navLinks.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    onClick={(e) => {
                      e.preventDefault();
                      scrollToSection(link.href);
                    }}
                    className="text-[#F5F0E8]/60 hover:text-[#D4A574] transition-colors text-sm"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Opening Hours */}
          <div>
            <h4 className="text-[#D4A574] text-sm tracking-wider uppercase mb-6">
              Öffnungszeiten
            </h4>
            <div className="flex items-start space-x-3 mb-4">
              <Clock className="w-4 h-4 text-[#D4A574] mt-0.5 flex-shrink-0" />
              <div className="text-sm text-[#F5F0E8]/60 space-y-1">
                <p>Mo – Fr: 8:00 – 18:00</p>
                <p>Sa: 9:00 – 17:00</p>
                <p>So: 10:00 – 16:00</p>
              </div>
            </div>
          </div>

          {/* Address & Contact */}
          <div>
            <h4 className="text-[#D4A574] text-sm tracking-wider uppercase mb-6">
              Kontakt
            </h4>
            <div className="flex items-start space-x-3 mb-6">
              <MapPin className="w-4 h-4 text-[#D4A574] mt-0.5 flex-shrink-0" />
              <div className="text-sm text-[#F5F0E8]/60">
                <p>Bornholmer Str. 12</p>
                <p>10439 Berlin</p>
              </div>
            </div>
            <a
              href="https://www.instagram.com/gulays_kitchen_/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center space-x-2 text-[#F5F0E8]/60 hover:text-[#D4A574] transition-colors"
            >
              <Instagram className="w-5 h-5" />
              <span className="text-sm">@gulays_kitchen_</span>
            </a>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-[#F5F0E8]/10">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 py-6 flex flex-col md:flex-row justify-between items-center">
          <p className="text-[#F5F0E8]/40 text-xs mb-4 md:mb-0">
            © {new Date().getFullYear()} Gülays Kitchen. Alle Rechte
            vorbehalten.
          </p>
          <button
            onClick={scrollToTop}
            className="flex items-center space-x-2 text-[#F5F0E8]/40 hover:text-[#D4A574] transition-colors text-xs"
          >
            <span>Nach oben</span>
            <ArrowUp className="w-4 h-4" />
          </button>
        </div>
      </div>
    </footer>
  );
}
