import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Instagram, X, Play, Briefcase } from "lucide-react";
import { Button } from "@/components/ui/button";

interface Reel {
  id: string;
  type: "reel" | "p";
  url: string;
}

const CORPORATE_REELS: Reel[] = [
  { id: "DOWISvHDTil", type: "p", url: "https://www.instagram.com/p/DOWISvHDTil/" },
  { id: "DP07rmhjR3n", type: "p", url: "https://www.instagram.com/p/DP07rmhjR3n/" },
  { id: "Co8S6piNogt", type: "p", url: "https://www.instagram.com/p/Co8S6piNogt/" },
];

const cardVariants = {
  hidden: { opacity: 0, y: 40, scale: 0.96 },
  show:   { opacity: 1, y: 0, scale: 1, transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] } },
};

export function CorporateReelsSection() {
  const [active, setActive] = useState<Reel | null>(null);

  return (
    <section id="corporate" className="py-32 relative overflow-hidden bg-background">
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/50 via-transparent to-black/50" />
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.035]"
        style={{
          backgroundImage:
            "linear-gradient(hsl(var(--foreground)) 1px,transparent 1px),linear-gradient(90deg,hsl(var(--foreground)) 1px,transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />
      <div className="pointer-events-none absolute left-0 top-0 h-full w-px bg-gradient-to-b from-transparent via-primary/25 to-transparent" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="mb-20"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-primary/30 bg-primary/10 text-primary text-xs tracking-[0.3em] uppercase font-semibold mb-8">
            <Briefcase className="w-3.5 h-3.5" />
            Corporate Production
          </div>
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">
            <h2 className="font-display text-4xl md:text-5xl font-bold leading-tight">
              Executive-Grade<br />
              <span className="text-primary">Corporate Films</span>
            </h2>
            <p className="text-muted-foreground max-w-sm lg:text-right text-sm leading-relaxed">
              Boardroom-ready productions that command authority — brand films, executive messaging, and corporate event coverage crafted with precision.
            </p>
          </div>
          <div className="mt-10 h-px w-full bg-gradient-to-r from-primary/40 via-primary/10 to-transparent" />
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-80px" }}
          transition={{ staggerChildren: 0.18 }}
          className="grid grid-cols-1 md:grid-cols-3 gap-6"
        >
          {CORPORATE_REELS.map((reel, idx) => (
            <motion.div
              key={reel.id}
              variants={cardVariants}
              onClick={() => setActive(reel)}
              className="group relative rounded-xl overflow-hidden border border-white/10 bg-black cursor-pointer shadow-2xl shadow-black/70"
              style={{ aspectRatio: "9/16" }}
            >
              {/* Live Instagram preview */}
              <div className="absolute inset-0">
                <iframe
                  src={`https://www.instagram.com/${reel.type}/${reel.id}/embed/`}
                  className="w-full h-full pointer-events-none"
                  scrolling="no"
                  frameBorder="0"
                  title={`Corporate preview ${reel.id}`}
                  allow="encrypted-media"
                />
              </div>

              {/* Overlay */}
              <div className="absolute inset-0 bg-black/55 group-hover:bg-black/38 transition-colors duration-400" />

              {/* Top accent */}
              <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/40 to-transparent" />

              {/* Index */}
              <div className="absolute top-4 left-4 w-7 h-7 rounded-full bg-primary/15 border border-primary/40 flex items-center justify-center text-primary text-xs font-bold font-mono">
                {String(idx + 1).padStart(2, "0")}
              </div>

              {/* Label */}
              <div className="absolute top-4 right-4 flex items-center gap-1.5 text-white/60">
                <Instagram className="w-3 h-3" />
                <span className="text-[10px] font-medium tracking-wider uppercase">Film Reel</span>
              </div>

              {/* Play button */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="relative flex items-center justify-center">
                  <div className="absolute w-24 h-24 rounded-full border border-primary/15 group-hover:scale-125 group-hover:opacity-0 transition-all duration-700" />
                  <div className="absolute w-16 h-16 rounded-full border border-primary/25 group-hover:scale-150 group-hover:opacity-0 transition-all duration-500" />
                  <div className="relative w-16 h-16 rounded-full bg-black/70 backdrop-blur-md border border-primary/40 group-hover:bg-primary group-hover:border-primary flex items-center justify-center transition-all duration-300 shadow-lg shadow-black/60">
                    <Play className="w-6 h-6 ml-1 text-primary group-hover:text-black fill-current transition-colors duration-300" />
                  </div>
                </div>
              </div>

              {/* Bottom hover label */}
              <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/95 to-transparent translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                <p className="text-white text-sm font-medium">Click to play</p>
              </div>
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

      {/* Playback Modal */}
      <AnimatePresence>
        {active && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-[200] flex items-center justify-center bg-black/92 backdrop-blur-sm p-4"
            onClick={() => setActive(null)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0, y: 30 }}
              animate={{ scale: 1,   opacity: 1, y: 0 }}
              exit={{    scale: 0.9, opacity: 0, y: 20 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className="relative w-full max-w-sm rounded-2xl overflow-hidden shadow-2xl border border-white/10 bg-black"
              style={{ aspectRatio: "9/16", maxHeight: "88vh" }}
              onClick={(e) => e.stopPropagation()}
            >
              <button
                onClick={() => setActive(null)}
                className="absolute top-3 right-3 z-10 w-9 h-9 bg-black/70 backdrop-blur-md border border-white/10 rounded-full flex items-center justify-center text-white hover:bg-primary hover:text-black transition-all duration-200"
              >
                <X className="w-4 h-4" />
              </button>
              <iframe
                src={`https://www.instagram.com/${active.type}/${active.id}/embed/`}
                className="w-full h-full"
                scrolling="no"
                frameBorder="0"
                allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"
                title={`Instagram ${active.type} ${active.id}`}
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
