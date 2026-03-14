import { motion } from "framer-motion";
import { Instagram, ExternalLink, Briefcase } from "lucide-react";
import { Button } from "@/components/ui/button";

const CORPORATE_REELS = [
  { id: "DOWISvHDTil", type: "p", url: "https://www.instagram.com/p/DOWISvHDTil/" },
  { id: "DP07rmhjR3n", type: "p", url: "https://www.instagram.com/p/DP07rmhjR3n/" },
  { id: "Co8S6piNogt", type: "p", url: "https://www.instagram.com/p/Co8S6piNogt/" },
];

const containerVariants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.18 } },
};

const cardVariants = {
  hidden: { opacity: 0, y: 40, scale: 0.96 },
  show:   { opacity: 1, y: 0, scale: 1, transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] } },
};

export function CorporateReelsSection() {
  return (
    <section id="corporate" className="py-32 relative overflow-hidden" style={{ background: "hsl(var(--background))" }}>
      {/* Dark structured overlay */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/60 via-transparent to-black/60" />
      {/* Grid texture */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage: "linear-gradient(hsl(var(--foreground)) 1px,transparent 1px),linear-gradient(90deg,hsl(var(--foreground)) 1px,transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />
      {/* Accent line */}
      <div className="pointer-events-none absolute left-0 top-0 h-full w-px bg-gradient-to-b from-transparent via-primary/30 to-transparent" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="mb-20"
        >
          {/* Label pill */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-primary/30 bg-primary/10 text-primary text-xs tracking-[0.3em] uppercase font-semibold mb-8">
            <Briefcase className="w-3.5 h-3.5" />
            Corporate Production
          </div>

          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">
            <div>
              <h2 className="font-display text-4xl md:text-5xl font-bold leading-tight">
                Executive-Grade<br />
                <span className="text-primary">Corporate Films</span>
              </h2>
            </div>
            <p className="text-muted-foreground max-w-sm lg:text-right text-sm leading-relaxed">
              Boardroom-ready productions that command authority. Brand films, executive messaging, and corporate event coverage — crafted with precision.
            </p>
          </div>

          {/* Divider */}
          <div className="mt-10 h-px w-full bg-gradient-to-r from-primary/40 via-primary/10 to-transparent" />
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-80px" }}
          className="grid grid-cols-1 md:grid-cols-3 gap-6"
        >
          {CORPORATE_REELS.map((reel, idx) => (
            <motion.div
              key={reel.id}
              variants={cardVariants}
              className="group relative rounded-xl overflow-hidden border border-white/10 bg-black shadow-2xl shadow-black/70"
              style={{ aspectRatio: "9/16" }}
            >
              {/* Corner index */}
              <div className="absolute top-3 left-3 z-20 w-7 h-7 rounded-full bg-primary/20 border border-primary/40 flex items-center justify-center text-primary text-xs font-bold font-mono">
                {String(idx + 1).padStart(2, "0")}
              </div>

              <iframe
                src={`https://www.instagram.com/${reel.type}/${reel.id}/embed/`}
                className="w-full h-full"
                scrolling="no"
                frameBorder="0"
                allowTransparency
                allow="encrypted-media"
                title={`Corporate reel ${reel.id}`}
              />

              <a
                href={reel.url}
                target="_blank"
                rel="noreferrer"
                className="absolute bottom-4 right-4 opacity-0 group-hover:opacity-100 transition-all duration-300 translate-y-2 group-hover:translate-y-0 bg-black/70 backdrop-blur-md text-white text-xs px-3 py-2 rounded-full flex items-center gap-1.5 border border-white/10"
              >
                <ExternalLink className="w-3 h-3" /> Open on Instagram
              </a>
            </motion.div>
          ))}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4, duration: 0.6 }}
          className="mt-16 text-center"
        >
          <Button
            size="lg"
            variant="outline"
            className="gap-3 px-10 group border-white/20 hover:border-primary"
            onClick={() => window.open("https://www.instagram.com/divinefilmstudio/", "_blank")}
          >
            <Instagram className="w-5 h-5 group-hover:scale-110 transition-transform" />
            See More Corporate Work
          </Button>
        </motion.div>
      </div>
    </section>
  );
}
