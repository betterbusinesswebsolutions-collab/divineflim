import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Instagram, X, Play } from "lucide-react";
import { Button } from "@/components/ui/button";

interface Reel {
  id: string;
  type: "reel" | "p";
  url: string;
}

const REELS: Reel[] = [
  { id: "DVHh0oEALVT", type: "reel", url: "https://www.instagram.com/reel/DVHh0oEALVT/" },
  { id: "DIRmC6mxOka", type: "p",    url: "https://www.instagram.com/p/DIRmC6mxOka/" },
  { id: "Cjxat_iJwX_", type: "p",    url: "https://www.instagram.com/p/Cjxat_iJwX_/" },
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
              className="group relative rounded-2xl overflow-hidden border border-white/10 bg-black cursor-pointer shadow-xl shadow-black/50"
              style={{ aspectRatio: "9/16" }}
            >
              {/* Live Instagram preview (pointer-events disabled so card click works) */}
              <div className="absolute inset-0">
                <iframe
                  src={`https://www.instagram.com/${reel.type}/${reel.id}/embed/`}
                  className="w-full h-full pointer-events-none"
                  scrolling="no"
                  frameBorder="0"
                  title={`Preview ${reel.id}`}
                  allow="encrypted-media"
                />
              </div>

              {/* Overlay so play button shows cleanly */}
              <div className="absolute inset-0 bg-black/50 group-hover:bg-black/35 transition-colors duration-400" />

              {/* Gold top line */}
              <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/60 to-transparent" />

              {/* Index + label */}
              <div className="absolute top-4 left-4 font-mono text-xs text-primary/70 tracking-widest">
                {String(idx + 1).padStart(2, "0")}
              </div>
              <div className="absolute top-4 right-4 flex items-center gap-1.5 text-white/60">
                <Instagram className="w-3 h-3" />
                <span className="text-[10px] font-medium tracking-wider uppercase">Film Reel</span>
              </div>

              {/* Play button */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="relative flex items-center justify-center">
                  <div className="absolute w-24 h-24 rounded-full border border-primary/20 group-hover:scale-125 group-hover:opacity-0 transition-all duration-700" />
                  <div className="absolute w-16 h-16 rounded-full border border-primary/30 group-hover:scale-150 group-hover:opacity-0 transition-all duration-500" />
                  <div className="relative w-16 h-16 rounded-full bg-black/60 backdrop-blur-md border border-primary/50 group-hover:bg-primary group-hover:border-primary flex items-center justify-center transition-all duration-300 shadow-lg shadow-black/40">
                    <Play className="w-6 h-6 ml-1 text-primary group-hover:text-black fill-current transition-colors duration-300" />
                  </div>
                </div>
              </div>

              {/* Bottom hover label */}
              <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/90 to-transparent translate-y-full group-hover:translate-y-0 transition-transform duration-300">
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
            See More on Instagram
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
