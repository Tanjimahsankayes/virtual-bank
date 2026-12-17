
import Image from "next/image";
import Link from "next/link";
import {
  FiArrowUpRight,
  FiFacebook,
  FiInstagram,
  FiLinkedin,
  FiTwitter,
  FiMail,
  FiPhone,
  FiMapPin,
  FiShield,
} from "react-icons/fi";

const Footer = () => {
//   const currentYear = new Date().getFullYear();

  const footerLinks = [
    {
      title: "Quick Links",
      links: [
        { name: "Home", href: "/" },
        { name: "Dashboard", href: "/dashboard" },
      ],
    },
    {
      title: "Banking Services",
      links: [
        { name: "Money Transfer", href: "/dashboard" },
        { name: "Transactions", href: "/dashboard" },
        { name: "Loan Services", href: "/dashboard" },
      ],
    },
  ];

  const socialLinks = [
    { icon: FiFacebook, href: "https://facebook.com", label: "Facebook" },
    { icon: FiInstagram, href: "https://instagram.com", label: "Instagram" },
    { icon: FiTwitter, href: "https://twitter.com", label: "Twitter" },
    { icon: FiLinkedin, href: "https://linkedin.com", label: "LinkedIn" },
  ];

  return (
    <footer className="relative overflow-hidden bg-[#061326] text-white">

      {/* Decorative background */}
      <div className="pointer-events-none absolute -right-40 -top-40 h-96 w-96 rounded-full bg-blue-600/10 blur-[120px]" />
      <div className="pointer-events-none absolute -bottom-40 -left-40 h-96 w-96 rounded-full bg-cyan-500/10 blur-[120px]" />

      <div className="relative mx-auto max-w-7xl px-6 pt-16 sm:px-10 lg:px-8">

        {/* Top Section */}
        <div className="grid gap-12 border-b border-white/10 pb-14 lg:grid-cols-[1.4fr_2fr]">

          {/* Brand */}
          <div className="max-w-sm">
            <Link href="/" className="inline-flex items-center gap-3">
              <Image
                src="/logo.png"
                alt="Virtual Bank Logo"
                width={48}
                height={48}
                className="h-12 w-12 object-contain"
              />
              <div>
                <h2 className="text-xl font-bold tracking-wide">
                  Virtual<span className="text-blue-400">Bank</span>
                </h2>
                <p className="text-[10px] tracking-[0.25em] text-slate-400">
                  BANKING REIMAGINED
                </p>
              </div>
            </Link>

            <p className="mt-6 text-sm leading-7 text-slate-400">
              Experience a smarter and simpler way to manage your money.
              Virtual Bank brings modern digital banking services together
              in one convenient platform.
            </p>

            {/* Social Links */}
            <div className="mt-7 flex items-center gap-3">
              {socialLinks.map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-slate-400 transition hover:border-blue-400/40 hover:bg-blue-500/15 hover:text-blue-300"
                >
                  <Icon size={18} />
                </a>
              ))}
            </div>
          </div>

          {/* Navigation Links */}
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3">
            {footerLinks.map((section) => (
              <div key={section.title}>
                <h3 className="mb-6 text-sm font-semibold text-white">
                  {section.title}
                </h3>

                <ul className="space-y-4">
                  {section.links.map((link) => (
                    <li key={link.name}>
                      <Link
                        href={link.href}
                        className="group inline-flex items-center gap-1 text-sm text-slate-400 transition hover:text-blue-300"
                      >
                        {link.name}
                        <FiArrowUpRight className="opacity-0 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100" />
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Contact & Security */}
        <div className="grid gap-8 border-b border-white/10 py-10 sm:grid-cols-2 lg:grid-cols-4">

          <div className="flex items-start gap-3">
            <FiMail className="mt-1 text-xl text-blue-400" />
            <div>
              <p className="text-xs text-slate-500">Email Support</p>
              <a
                href="mailto:support@virtualbank.com"
                className="mt-1 block text-sm text-slate-300 hover:text-blue-300"
              >
                support@virtualbank.com
              </a>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <FiPhone className="mt-1 text-xl text-blue-400" />
            <div>
              <p className="text-xs text-slate-500">Phone Support</p>
              <a
                href="tel:+8801700000000"
                className="mt-1 block text-sm text-slate-300 hover:text-blue-300"
              >
                +880 1700-000000
              </a>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <FiMapPin className="mt-1 text-xl text-blue-400" />
            <div>
              <p className="text-xs text-slate-500">Location</p>
              <p className="mt-1 text-sm text-slate-300">
                Dhaka, Bangladesh
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <FiShield className="mt-1 text-xl text-blue-400" />
            <div>
              <p className="text-xs text-slate-500">Security</p>
              <p className="mt-1 text-sm text-slate-300">
                Security-focused banking experience
              </p>
            </div>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="flex flex-col items-center justify-between gap-5 py-7 text-center sm:flex-row sm:text-left">
          <p className="text-xs text-slate-500">
            © 2026 Virtual Bank. All rights reserved.
          </p>


          <p className="text-xs text-slate-500">
            Built for smarter banking.
          </p>
        </div>

      </div>
    </footer>
  );
};

export default Footer;
