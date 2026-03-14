import { motion } from "framer-motion";
import { Instagram, ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/button";

const REELS = [
  { id: "DVHh0oEALVT", type: "reel", url: "https://www.instagram.com/reel/DVHh0oEALVT/" },
  { id: "DIRmC6mxOka", type: "p",    url: "https://www.instagram.com/p/DIRmC6mxOka/" },
  { id: "Cjxat_iJwX_", type: "p",    url: "https://www.instagram.com/p/Cjxat_iJwX_/" },
];

const containerVariants = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.18 },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 40, scale: 0.96 },
  show:   { opacity: 1, y: 0,  scale: 1, transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] } },
};

export function VideosSection() {
  return (
    <section id="work" className="py-32 bg-background relative overflow-hidden">
      {/* Ambient glow */}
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
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-80px" }}
          className="grid grid-cols-1 md:grid-cols-3 gap-6"
        >
          {REELS.map((reel) => (
            <motion.div
              key={reel.id}
              variants={cardVariants}
              className="group relative rounded-2xl overflow-hidden border border-white/8 bg-card shadow-xl shadow-black/40"
              style={{ aspectRatio: "9/16" }}
            >
              <iframe
                src={`https://www.instagram.com/${reel.type}/${reel.id}/embed/`}
                className="w-full h-full"
                scrolling="no"
                frameBorder="0"
                allowTransparency
                allow="encrypted-media"
                title={`Instagram reel ${reel.id}`}
              />
              {/* Visit overlay on hover */}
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
            See More on Instagram
          </Button>
        </motion.div>
      </div>
    </section>
  );
}
