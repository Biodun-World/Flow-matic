import { Zap } from "lucide-react";

const links = {
  Product: ["Features", "Integrations", "Pricing", "Changelog", "Roadmap"],
  Company: ["About", "Blog", "Careers", "Press", "Contact"],
  Legal: ["Privacy Policy", "Terms of Service", "Cookie Policy", "Security"],
  Resources: ["Documentation", "API Reference", "Status", "Community", "Support"],
};

export default function Footer() {
  return (
    <footer className="border-t border-white/5 bg-surface/20 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-6">

        {/* Top */}
        <div className="grid grid-cols-2 md:grid-cols-5 gap-10 mb-16">

          {/* Brand */}
          <div className="col-span-2 md:col-span-1 flex flex-col gap-4">
            <a href="/" className="flex items-center gap-2 font-black text-xl tracking-tight w-fit">
              <span className="bg-primary p-1.5 rounded-md">
                <Zap size={16} className="text-white" />
              </span>
              <span className="text-foreground">flow</span>
              <span className="text-gradient">matic</span>
            </a>
            <p className="text-sm text-muted leading-relaxed">
              The automation platform built for modern B2B teams.
            </p>
            <div className="flex items-center gap-2 mt-2">
              <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
              <span className="text-xs text-muted">All systems operational</span>
            </div>
          </div>

          {/* Links */}
          {Object.entries(links).map(([category, items]) => (
            <div key={category} className="flex flex-col gap-4">
              <span className="text-xs font-bold text-foreground uppercase tracking-widest">
                {category}
              </span>
              <ul className="flex flex-col gap-2">
                {items.map((item) => (
                  <li key={item}>
                    <a
                      href="#"
                      className="text-sm text-muted hover:text-foreground transition-colors duration-200"
                    >
                      {item}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom */}
        <div className="border-t border-white/5 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs text-muted">
            © {new Date().getFullYear()} Flowmatic, Inc. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            {["Twitter", "LinkedIn", "GitHub", "YouTube"].map((social) => (
              <a
                key={social}
                href="#"
                className="text-xs text-muted hover:text-foreground transition-colors duration-200"
              >
                {social}
              </a>
            ))}
          </div>
        </div>

      </div>
    </footer>
  );
}