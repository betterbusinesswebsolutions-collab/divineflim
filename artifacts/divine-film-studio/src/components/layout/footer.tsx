import { Instagram, Mail, MapPin } from "lucide-react";

export function Footer() {
  const scrollTo = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <footer className="bg-black border-t border-border pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          <div className="md:col-span-2">
            <h3 className="font-display text-2xl font-bold tracking-widest uppercase mb-6">
              Divine<span className="text-primary">.</span>
            </h3>
            <p className="text-muted-foreground max-w-sm mb-8">
              Crafting timeless cinematic experiences. Driven by storytelling, elevated by luxury.
            </p>
            <div className="flex space-x-4">
              <a href="https://www.instagram.com/divinefilmstudio/" target="_blank" rel="noreferrer" className="w-10 h-10 rounded-full bg-card flex items-center justify-center text-foreground hover:bg-primary hover:text-primary-foreground transition-all">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="mailto:hello@divinefilmstudio.com" className="w-10 h-10 rounded-full bg-card flex items-center justify-center text-foreground hover:bg-primary hover:text-primary-foreground transition-all">
                <Mail className="w-5 h-5" />
              </a>
            </div>
          </div>
          
          <div>
            <h4 className="font-display font-semibold mb-6 uppercase tracking-wider text-sm text-foreground/80">Navigation</h4>
            <ul className="space-y-4">
              <li><button onClick={() => scrollTo("hero")} className="text-muted-foreground hover:text-primary transition-colors">Home</button></li>
              <li><button onClick={() => scrollTo("work")} className="text-muted-foreground hover:text-primary transition-colors">Our Work</button></li>
              <li><button onClick={() => scrollTo("services")} className="text-muted-foreground hover:text-primary transition-colors">Services</button></li>
              <li><button onClick={() => scrollTo("contact")} className="text-muted-foreground hover:text-primary transition-colors">Contact</button></li>
            </ul>
          </div>

          <div>
            <h4 className="font-display font-semibold mb-6 uppercase tracking-wider text-sm text-foreground/80">Contact</h4>
            <ul className="space-y-4 text-muted-foreground">
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-primary shrink-0" />
                <span>Available Worldwide<br/>Based in Los Angeles</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-primary shrink-0" />
                <a href="mailto:hello@divinefilmstudio.com" className="hover:text-primary transition-colors">hello@divinefilmstudio.com</a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-border pt-8 flex flex-col md:flex-row items-center justify-between text-sm text-muted-foreground">
          <p>&copy; {new Date().getFullYear()} Divine Film Studio. All rights reserved.</p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <a href="#" className="hover:text-foreground transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-foreground transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
