import { motion } from "framer-motion";
import { Clapperboard, Heart, Briefcase, Sparkles } from "lucide-react";
import { cn } from "@/lib/utils";

const services = [
  {
    title: "Film Production",
    desc: "Cinematic productions, short films, and music videos crafted with industry-leading equipment and visionary direction.",
    icon: Clapperboard,
    theme: "gold"
  },
  {
    title: "Weddings",
    desc: "Romantic, storytelling-driven timeless memories. We capture the warmth and elegance of your special day in stunning detail.",
    icon: Heart,
    theme: "warm"
  },
  {
    title: "Corporate",
    desc: "Executive video production, brand films, and corporate event coverage delivered with a boardroom-serious professional tone.",
    icon: Briefcase,
    theme: "corporate"
  },
  {
    title: "Brand Management",
    desc: "Managing your visual brand identity, social strategy, and delivering consistent, high-end content creation that converts.",
    icon: Sparkles,
    theme: "gold"
  }
];

export function ServicesSection() {
  return (
    <section id="services" className="py-32 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-background via-card/50 to-background" />
      
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <h2 className="font-display text-4xl md:text-5xl font-bold mb-4">Our <span className="text-primary">Services</span></h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">Comprehensive visual solutions tailored to your unique story.</p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {services.map((service, idx) => {
            const Icon = service.icon;
            const isCorporate = service.theme === "corporate";
            
            return (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1, duration: 0.6 }}
                className={cn(
                  "p-8 md:p-10 rounded-2xl border transition-all duration-500 hover:-translate-y-2 relative overflow-hidden group",
                  isCorporate
                    ? "bg-corporate border-corporate-border hover:border-slate-500 hover:shadow-2xl hover:shadow-slate-500/10"
                    : "bg-card border-border hover:border-primary/50 hover:shadow-2xl hover:shadow-primary/10"
                )}
              >
                {/* Background Glow */}
                <div className={cn(
                  "absolute -top-24 -right-24 w-48 h-48 rounded-full blur-3xl opacity-0 group-hover:opacity-20 transition-opacity duration-700",
                  isCorporate ? "bg-slate-400" : "bg-primary"
                )} />

                <div className={cn(
                  "w-16 h-16 rounded-xl flex items-center justify-center mb-6 transition-colors",
                  isCorporate ? "bg-slate-800 text-slate-300 group-hover:text-white" : "bg-primary/10 text-primary group-hover:bg-primary group-hover:text-primary-foreground"
                )}>
                  <Icon className="w-8 h-8" />
                </div>
                
                <h3 className={cn(
                  "font-display text-2xl font-bold mb-4",
                  isCorporate ? "text-slate-100" : "text-foreground"
                )}>
                  {service.title}
                </h3>
                
                <p className={cn(
                  "text-base leading-relaxed",
                  isCorporate ? "text-slate-400" : "text-muted-foreground"
                )}>
                  {service.desc}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
