import { Phone, Mail, Film } from "lucide-react";
import { motion } from "framer-motion";

const contacts = [
  {
    icon: Phone,
    title: "Call Us Directly",
    sub: "Available 7 days a week",
    value: "+1 905-757-1100",
    href: "tel:+19057571100",
  },
  {
    icon: Mail,
    title: "Email Us",
    sub: "We respond within 24 hours",
    value: "divinefilmstudio@gmail.com",
    href: "mailto:divinefilmstudio@gmail.com",
  },
  {
    icon: Film,
    title: "Free Consultation",
    sub: "Tell us about your project",
    value: "Book a discovery call",
    href: "tel:+19057571100",
  },
];

export function CtaSection() {
  return (
    <section className="px-4 md:px-8 py-10 bg-background">
      <motion.div
        initial={{ opacity: 0, y: 32 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className="max-w-6xl mx-auto rounded-3xl bg-[#0a0a0a] border border-white/5 px-8 md:px-14 py-14 relative overflow-hidden"
      >
        {/* Subtle gold glow top-left */}
        <div className="absolute -top-32 -left-32 w-80 h-80 rounded-full bg-primary/10 blur-3xl pointer-events-none" />
        <div className="absolute -bottom-24 right-0 w-64 h-64 rounded-full bg-primary/5 blur-3xl pointer-events-none" />

        {/* Headline */}
        <div className="relative mb-10">
          <h2 className="font-display font-black text-4xl md:text-5xl lg:text-6xl text-white leading-tight mb-4">
            Ready to Tell<br className="hidden sm:block" /> Your Story?
          </h2>
          <p className="text-white/50 text-base md:text-lg max-w-lg leading-relaxed">
            Let's create something cinematic together. Reach out today for a
            custom quote — we respond quickly.
          </p>
        </div>

        {/* 3 contact columns */}
        <div className="relative grid grid-cols-1 sm:grid-cols-3 gap-8 mb-10">
          {contacts.map(({ icon: Icon, title, sub, value, href }) => (
            <div key={title} className="flex items-start gap-4">
              <div className="w-10 h-10 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center shrink-0">
                <Icon className="w-5 h-5 text-primary" />
              </div>
              <div>
                <p className="font-semibold text-white text-sm mb-0.5">{title}</p>
                <p className="text-white/40 text-xs mb-2">{sub}</p>
                <a
                  href={href}
                  className="text-white font-bold text-sm hover:text-primary transition-colors duration-200 break-all"
                >
                  {value}
                </a>
              </div>
            </div>
          ))}
        </div>

        {/* CTA button */}
        <div className="relative">
          <a
            href="tel:+19057571100"
            className="inline-flex items-center gap-3 bg-primary text-primary-foreground font-bold text-sm md:text-base px-8 py-4 rounded-2xl hover:brightness-110 active:scale-95 transition-all duration-200 shadow-lg shadow-primary/20"
          >
            <Phone className="w-5 h-5 shrink-0" />
            Call Now — +1 905-757-1100
          </a>
        </div>
      </motion.div>
    </section>
  );
}
