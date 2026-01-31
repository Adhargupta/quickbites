import { motion } from "framer-motion";
import { ExternalLink, Github } from "lucide-react";

const Footer = () => {
  return (
    <footer className="relative py-10 border-t border-border/30 w-[100%] flex justify-center">
      <div className="container px-4 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Logo */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
            className="text-xl font-bold"
          >
            <span className="text-primary">Quick</span>
            <span className="text-foreground">Bite</span>
          </motion.div>

          {/* Center content */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="flex flex-col items-center gap-2 text-center"
          >
            <a
              href="https://dcic.pidesk.in/codecraft"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors group"
            >
              <span>@DCIC-CodeCraft_2k26</span>
              <ExternalLink
                size={14}
                className="opacity-0 group-hover:opacity-100 transition-opacity"
              />
            </a>

            {/* GitHub link */}
            <a
              href="https://github.com/Adhargupta"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors"
            >
              <Github size={16} />
              <span>GitHub</span>
            </a>
          </motion.div>

          {/* Creator credit */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-muted-foreground text-sm"
          >
            Built by{" "}
            <span className="text-foreground font-medium">Adhar Gupta</span>
          </motion.div>
        </div>

        {/* Bottom line */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-8 pt-6 border-t border-border/20 text-center text-muted-foreground text-xs"
        >
          © 2026 QuickBite. Made with 🧡 for food lovers everywhere.
        </motion.div>
      </div>
    </footer>
  );
};

export default Footer;
