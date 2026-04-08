import { PenLine, MapPin, Phone, Mail, ArrowUp } from "lucide-react"

const quickLinks = [
  { id: 1, label: "Home", href: "#" },
  { id: 2, label: "Blog", href: "#" },
  { id: 3, label: "Contact", href: "#" },
  { id: 4, label: "Privacy Policy", href: "#" },
  { id: 5, label: "Terms of Service", href: "#" },
]

const contactInfo = [
  {
    id: 1,
    icon: MapPin,
    details: ["123 Business Ave", "New York, NY 10001"],
    color: "text-pink-500",
  },
  {
    id: 2,
    icon: Phone,
    details: ["+1 (555) 123-4567"],
    color: "text-blue-400",
  },
  {
    id: 3,
    icon: Mail,
    details: ["hello@businessblog.com"],
    color: "text-blue-400",
  },
]

const Footer = () => {
  const scrollToTop = () => window.scrollTo({ top: 0, behavior: "smooth" })

  return (
    <footer className="bg-[#0a0f1e] pt-16 pb-8">
      <div className="container">
        {/* Top */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-16">

          {/* Brand */}
          <div className="flex flex-col gap-4">
            <div className="flex items-center gap-2">
              <PenLine size={22} className="text-blue-400" />
              <span className="text-white font-bold text-xl">BusinessBlog</span>
            </div>
            <p className="text-white/40 text-sm leading-relaxed max-w-xs">
              Your premier source for business insights, industry trends, and
              corporate innovation stories. Stay ahead with expert analysis and
              in-depth reporting.
            </p>
          </div>

          {/* Quick Links */}
          <div className="flex flex-col gap-4">
            <h6 className="text-blue-400 font-semibold">Quick Links</h6>
            <ul className="flex flex-col gap-3">
              {quickLinks.map((link) => (
                <li key={link.id}>
                  
                  <a  href={link.href}
                    className="text-white/40 text-sm hover:text-white transition-colors duration-200"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="flex flex-col gap-4">
            <h6 className="text-blue-400 font-semibold">Contact</h6>
            <ul className="flex flex-col gap-4">
              {contactInfo.map(({ id, icon: Icon, details, color }) => (
                <li key={id} className="flex items-start gap-3">
                  <Icon size={16} className={`${color} shrink-0 mt-0.5`} />
                  <div className="flex flex-col">
                    {details.map((detail) => (
                      <span key={detail} className="text-white/40 text-sm">
                        {detail}
                      </span>
                    ))}
                  </div>
                </li>
              ))}
            </ul>
          </div>

        </div>

        {/* Divider */}
        <hr className="border-white/10 mb-8" />

        {/* Bottom */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-white/30 text-sm">
            © 2026 BusinessBlog. All rights reserved.
          </p>

          {/* Back to top */}
          <button
            onClick={scrollToTop}
            className="flex items-center gap-2 text-white/40 text-sm hover:text-white transition-colors duration-200 group"
          >
            Back to top
            <span className="w-7 h-7 rounded-full border border-white/20 flex items-center justify-center group-hover:border-white/50 transition-colors duration-200">
              <ArrowUp size={13} />
            </span>
          </button>

        </div>
      </div>
    </footer>
  )
}

export default Footer