import { Instagram, Mail, Phone, MapPin } from "lucide-react";

export function Footer() {
  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <footer className="bg-black border-t border-white/5 pt-20 pb-6">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          <div className="md:col-span-2">
            <h3 className="font-display text-2xl font-bold tracking-widest uppercase mb-4">
              Divine<span className="text-primary">.</span>
            </h3>
            <p className="text-muted-foreground max-w-sm mb-8 text-sm leading-relaxed">
              Crafting timeless cinematic experiences. Driven by storytelling, elevated by luxury.
            </p>
            <div className="flex space-x-3">
              <a
                href="https://www.instagram.com/divinefilmstudio/"
                target="_blank"
                rel="noreferrer"
                className="w-10 h-10 rounded-full bg-card border border-border flex items-center justify-center text-muted-foreground hover:bg-primary hover:text-primary-foreground hover:border-primary transition-all duration-300"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href="mailto:divinefilmstudio@gmail.com"
                className="w-10 h-10 rounded-full bg-card border border-border flex items-center justify-center text-muted-foreground hover:bg-primary hover:text-primary-foreground hover:border-primary transition-all duration-300"
              >
                <Mail className="w-4 h-4" />
              </a>
              <a
                href="tel:+19057571100"
                className="w-10 h-10 rounded-full bg-card border border-border flex items-center justify-center text-muted-foreground hover:bg-primary hover:text-primary-foreground hover:border-primary transition-all duration-300"
              >
                <Phone className="w-4 h-4" />
              </a>
            </div>
          </div>

          <div>
            <h4 className="font-display font-semibold mb-6 uppercase tracking-wider text-xs text-foreground/60">Navigation</h4>
            <ul className="space-y-3">
              {[
                { label: "Home",      id: "hero" },
                { label: "Our Work",  id: "work" },
                { label: "Corporate", id: "corporate" },
                { label: "Services",  id: "services" },
                { label: "Contact",   id: "contact" },
              ].map(({ label, id }) => (
                <li key={id}>
                  <button
                    onClick={() => scrollTo(id)}
                    className="text-sm text-muted-foreground hover:text-primary transition-colors"
                  >
                    {label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-display font-semibold mb-6 uppercase tracking-wider text-xs text-foreground/60">Contact</h4>
            <ul className="space-y-4 text-muted-foreground">
              <li className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                <span className="text-sm">GTA, L6P</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-primary shrink-0" />
                <a href="mailto:divinefilmstudio@gmail.com" className="text-sm hover:text-primary transition-colors break-all">
                  divinefilmstudio@gmail.com
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-primary shrink-0" />
                <a href="tel:+19057571100" className="text-sm hover:text-primary transition-colors">
                  +1 905-757-1100
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/5 pt-6 flex flex-col md:flex-row items-center justify-between gap-3">
          <p className="text-xs text-muted-foreground/60">
            &copy; {new Date().getFullYear()} Divine Film Studio. All rights reserved.
          </p>
          <div className="flex items-center gap-5">
            <a href="#" className="text-xs text-muted-foreground/50 hover:text-muted-foreground transition-colors">Privacy Policy</a>
            <a href="#" className="text-xs text-muted-foreground/50 hover:text-muted-foreground transition-colors">Terms</a>
            {/* Made by Scaleflow */}
            <span className="text-[10px] text-muted-foreground/30 tracking-wide">made by scaleflow</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
