import { Mail, Linkedin, Twitter, Github } from "lucide-react";

const footerLinks = {
  Product: [
    { label: "For Companies", href: "#for-companies" },
    { label: "For Individuals", href: "#for-individuals" },
    { label: "Integrations", href: "#integrations" },
    { label: "Pricing", href: "#pricing" },
    { label: "Chrome Extension", href: "https://chromewebstore.google.com/detail/syncsignature-email-signa/hegdpfhigjejafalbfofgcgjhionhkjg" },
  ],
  Company: [
    { label: "About", href: "/about" },
    { label: "Blog", href: "/blog" },
    { label: "Careers", href: "/careers" },
    { label: "Press", href: "/press" },
  ],
  Resources: [
    { label: "Documentation", href: "/docs" },
    { label: "Email Signature Guide", href: "/email-signature-management/" },
    { label: "Template Gallery", href: "/templates" },
    { label: "Status", href: "/status" },
    { label: "FAQ", href: "#faq" },
  ],
  Legal: [
    { label: "Privacy Policy", href: "/privacy" },
    { label: "Terms of Service", href: "/terms" },
    { label: "Cookie Policy", href: "/cookies" },
    { label: "GDPR", href: "/gdpr" },
  ],
};

const socials = [
  { icon: <Linkedin size={16} />, href: "https://linkedin.com", label: "LinkedIn" },
  { icon: <Twitter size={16} />, href: "https://twitter.com", label: "Twitter / X" },
  { icon: <Github size={16} />, href: "https://github.com", label: "GitHub" },
  { icon: <Mail size={16} />, href: "mailto:hello@syncsignature.com", label: "Email" },
];

export default function Footer() {
  return (
    <footer className="bg-zinc-950 text-zinc-400" aria-label="Site footer">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 pt-20 pb-10">
        {/* Top: Logo + links */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-10 pb-16 border-b border-zinc-800">
          {/* Brand */}
          <div className="col-span-2 md:col-span-3 lg:col-span-2">
            <a href="/" className="flex items-center gap-2.5 mb-5 group w-fit">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-violet-600 to-indigo-600 flex items-center justify-center shadow-md">
                <span className="text-white font-bold text-sm leading-none">S</span>
              </div>
              <span className="font-semibold text-white text-[15px] tracking-tight">
                Sync<span className="text-violet-400">Signature</span>
              </span>
            </a>
            <p className="text-sm text-zinc-500 leading-relaxed max-w-xs">
              The professional email signature platform for companies and individuals.
              Create, deploy, and manage signatures at scale.
            </p>
            <div className="flex items-center gap-3 mt-6">
              {socials.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  aria-label={s.label}
                  className="w-8 h-8 rounded-lg bg-zinc-800 hover:bg-violet-600 flex items-center justify-center text-zinc-400 hover:text-white transition-all duration-200"
                >
                  {s.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Links */}
          {Object.entries(footerLinks).map(([group, links]) => (
            <div key={group}>
              <h3 className="text-xs font-semibold text-zinc-300 uppercase tracking-widest mb-4">
                {group}
              </h3>
              <ul className="space-y-3">
                {links.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="text-sm text-zinc-500 hover:text-zinc-200 transition-colors duration-200"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-zinc-600">
            © {new Date().getFullYear()} SyncSignature. All rights reserved.
          </p>
          <div className="flex items-center gap-1 text-xs text-zinc-600">
            <span>Made with</span>
            <span className="text-violet-500">♥</span>
            <span>for teams who care about their brand</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
