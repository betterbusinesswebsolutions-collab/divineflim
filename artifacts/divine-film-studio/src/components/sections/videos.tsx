import { useState } from "react";
import { motion } from "framer-motion";
import { Play, X, Instagram } from "lucide-react";
import { Button } from "@/components/ui/button";

const VIDEO_IDS = [
  "dQw4w9WgXcQ", 
  "jNQXAC9IVRw", 
  "9bZkp7q19f0", 
  "L_jWHffIx5E", 
  "kJQP7kiw5Fk", 
  "fJ9rUzIMcZQ"
];

export function VideosSection() {
  const [activeVideo, setActiveVideo] = useState<string | null>(null);

  return (
    <section id="work" className="py-32 bg-background relative">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="font-display text-4xl md:text-5xl font-bold mb-4">Featured <span className="text-primary">Reels</span></h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">A glimpse into our visual storytelling. From breathtaking weddings to dynamic brand films.</p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {VIDEO_IDS.map((id, idx) => (
            <motion.div
              key={id}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1, duration: 0.5 }}
              className="relative aspect-[4/5] md:aspect-video rounded-xl overflow-hidden group cursor-pointer border border-white/5"
              onClick={() => setActiveVideo(id)}
            >
              <img
                src={`https://img.youtube.com/vi/${id}/hqdefault.jpg`}
                alt="Video thumbnail"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent group-hover:bg-black/40 transition-colors duration-500" />
              
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-16 h-16 rounded-full bg-black/50 backdrop-blur-md border border-primary/50 flex items-center justify-center text-primary transform scale-90 opacity-80 group-hover:scale-100 group-hover:opacity-100 group-hover:bg-primary group-hover:text-primary-foreground transition-all duration-300 shadow-xl shadow-black/50">
                  <Play className="w-6 h-6 ml-1 fill-current" />
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-16 text-center"
        >
          <Button 
            size="lg" 
            variant="outline" 
            className="gap-3 px-8 group"
            onClick={() => window.open("https://www.instagram.com/divinefilmstudio/", "_blank")}
          >
            <Instagram className="w-5 h-5 group-hover:scale-110 transition-transform" />
            See More on Instagram
          </Button>
        </motion.div>
      </div>

      {/* Lightbox Modal */}
      {activeVideo && (
        <div 
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/95 backdrop-blur-sm p-4 md:p-12 animate-in fade-in duration-300"
          onClick={() => setActiveVideo(null)}
        >
          <div 
            className="relative w-full max-w-6xl aspect-video bg-black rounded-xl overflow-hidden shadow-2xl shadow-primary/10 border border-white/10" 
            onClick={e => e.stopPropagation()}
          >
            <button 
              onClick={() => setActiveVideo(null)} 
              className="absolute top-4 right-4 z-10 p-3 bg-black/60 text-white rounded-full hover:bg-primary hover:text-black transition-colors"
            >
              <X className="w-6 h-6" />
            </button>
            <iframe 
              src={`https://www.youtube.com/embed/${activeVideo}?autoplay=1&rel=0`} 
              className="w-full h-full" 
              allow="autoplay; fullscreen; encrypted-media" 
            />
          </div>
        </div>
      )}
    </section>
  );
}
