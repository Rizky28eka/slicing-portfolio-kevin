import { Github, Instagram, Facebook, Mail, Phone } from "lucide-react";

const Footer = () => {
  return (
    <footer className="border-t border-border py-12">
      <div className="container flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
        <div>
          <div className="flex gap-6 text-sm font-medium mb-4">
            <a href="#home" className="text-primary hover:underline">Home</a>
            <a href="#projects" className="text-muted-foreground hover:text-foreground">Projects</a>
            <a href="#about" className="text-muted-foreground hover:text-foreground">About</a>
          </div>
          <p className="font-semibold text-sm">Interested in working together?</p>
          <div className="mt-3 flex gap-3">
            <a
              href="mailto:Kevin.tandi110@gmail.com"
              className="inline-flex items-center px-4 py-2 rounded-lg bg-primary text-primary-foreground text-xs font-semibold hover:opacity-90 transition"
            >
              Get In Touch
            </a>
            <a
              href="#projects"
              className="inline-flex items-center px-4 py-2 rounded-lg border border-foreground text-xs font-semibold hover:bg-secondary transition"
            >
              Browse Projects
            </a>
          </div>
        </div>

        <div className="flex flex-col items-end gap-4">
          <div className="flex gap-4 text-muted-foreground">
            <a href="mailto:Kevin.tandi110@gmail.com" className="hover:text-foreground transition" title="Email"><Mail size={18} /></a>
            <a href="tel:081238728067" className="hover:text-foreground transition" title="Phone"><Phone size={18} /></a>
            <a href="https://instagram.com/martoontann" target="_blank" rel="noopener noreferrer" className="hover:text-foreground transition" title="Instagram"><Instagram size={18} /></a>
            <a href="https://facebook.com/martoontann" target="_blank" rel="noopener noreferrer" className="hover:text-foreground transition" title="Facebook"><Facebook size={18} /></a>
            <a href="https://github.com/kevintandi09" target="_blank" rel="noopener noreferrer" className="hover:text-foreground transition" title="GitHub"><Github size={18} /></a>
          </div>
          <div className="text-xs text-muted-foreground text-right">
            <p>Kevin.tandi110@gmail.com · 081238728067</p>
            <p className="mt-1">Made with 💜 by Kevin Tandi</p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
