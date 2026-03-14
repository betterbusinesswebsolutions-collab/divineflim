import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Instagram, X, Play } from "lucide-react";
import { Button } from "@/components/ui/button";

interface Reel {
  id: string;
  type: "reel" | "p";
  url: string;
  label: string;
}

const REELS: Reel[] = [
  { id: "DVHh0oEALVT", type: "reel", url: "https://www.instagram.com/reel/DVHh0oEALVT/", label: "Film Reel" },
  { id: "DIRmC6mxOka", type: "p",    url: "https://www.instagram.com/p/DIRmC6mxOka/",   label: "Cinematic" },
  { id: "Cjxat_iJwX_", type: "p",    url: "https://www.instagram.com/p/Cjxat_iJwX_/",   label: "Storytelling" },
];

const cardVariants = {
  hidden: { opacity: 0, y: 40, scale: 0.96 },
  show:   { opacity: 1, y: 0,  scale: 1, transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] } },
};

export function VideosSection() {
  const [active, setActive] = useState<Reel | null>(null);

  return (
    <section id="work" className="py-32 bg-background relative overflow-hidden">
      <div className="pointer-events-none absolute -top-40 left-1/2 -translate-x-1/2 w-[700px] h-[400px] rounded-full bg-primary/5 blur-[120px]" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="text-center mb-20"
        >
          <p className="text-primary text-xs tracking-[0.35em] uppercase font-medium mb-4">Portfolio</p>
          <h2 className="font-display text-4xl md:text-5xl font-bold mb-5">
            Featured <span className="text-primary">Reels</span>
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto">
            A glimpse into our visual storytelling — from breathtaking weddings to dynamic brand films.
          </p>
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-80px" }}
          transition={{ staggerChildren: 0.18 }}
          className="grid grid-cols-1 md:grid-cols-3 gap-6"
        >
          {REELS.map((reel, idx) => (
            <motion.div
              key={reel.id}
              variants={cardVariants}
              onClick={() => setActive(reel)}
              className="group relative rounded-2xl overflow-hidden border border-white/8 bg-[#0a0a0a] cursor-pointer shadow-xl shadow-black/50"
              style={{ aspectRatio: "9/16" }}
            >
              {/* Cinematic gradient background */}
              <div className="absolute inset-0 bg-gradient-to-br from-zinc-900 via-black to-zinc-950" />
              {/* Film grain texture */}
              <div
                className="absolute inset-0 opacity-[0.06]"
                style={{
                  backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='1'/%3E%3C/svg%3E")`,
                  backgroundSize: "150px",
                }}
              />
              {/* Gold top line */}
              <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/60 to-transparent" />

              {/* Index number */}
              <div className="absolute top-5 left-5 font-mono text-xs text-primary/60 tracking-widest">
                {String(idx + 1).padStart(2, "0")}
              </div>

              {/* Instagram label */}
              <div className="absolute top-5 right-5 flex items-center gap-1.5 text-white/30">
                <Instagram className="w-3.5 h-3.5" />
                <span className="text-[10px] font-medium tracking-wider uppercase">{reel.label}</span>
              </div>

              {/* Center play button */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="relative flex items-center justify-center">
                  {/* Pulse rings */}
                  <div className="absolute w-24 h-24 rounded-full border border-primary/20 group-hover:scale-125 group-hover:opacity-0 transition-all duration-700" />
                  <div className="absolute w-16 h-16 rounded-full border border-primary/30 group-hover:scale-150 group-hover:opacity-0 transition-all duration-500" />
                  {/* Button */}
                  <div className="relative w-16 h-16 rounded-full bg-black/60 backdrop-blur-md border border-primary/50 group-hover:bg-primary group-hover:border-primary flex items-center justify-center transition-all duration-400 shadow-lg shadow-black/40">
                    <Play className="w-6 h-6 ml-1 text-primary group-hover:text-primary-foreground fill-current transition-colors duration-300" />
                  </div>
                </div>
              </div>

              {/* Bottom label */}
              <div className="absolute bottom-0 left-0 right-0 p-5 bg-gradient-to-t from-black/90 via-black/40 to-transparent translate-y-full group-hover:translate-y-0 transition-transform duration-400">
                <p className="text-white text-sm font-medium">View on Instagram</p>
                <p className="text-white/50 text-xs mt-0.5">Click to play</p>
              </div>

              {/* Hover overlay */}
              <div className="absolute inset-0 bg-primary/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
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
            See More on Instagram
          </Button>
        </motion.div>
      </div>

      {/* Modal */}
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
                allowTransparency={true}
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
