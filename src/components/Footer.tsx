import { GraduationCap, Mail, Phone, MapPin, MessageCircle, Facebook, Instagram, Linkedin } from "lucide-react";
import { Button } from "@/components/ui/button";

const Footer = () => {
  const footerLinks = {
    Platform: [
      { label: "Browse Universities", href: "#" },
      { label: "Course Search", href: "#" },
      { label: "Placement Data", href: "#" },
      { label: "Fee Calculator", href: "#" }
    ],
    Support: [
      { label: "Help Center", href: "#" },
      { label: "Student Stories", href: "#" },
      { label: "Application Guide", href: "#" },
      { label: "Contact Support", href: "#" }
    ],
    Company: [
      { label: "About Us", href: "#" },
      { label: "Careers", href: "#" },
      { label: "News & Updates", href: "#" },
      { label: "Partners", href: "#" }
    ],
    Legal: [
      { label: "Privacy Policy", href: "#" },
      { label: "Terms of Service", href: "#" },
      { label: "Cookie Policy", href: "#" },
      { label: "Refund Policy", href: "#" }
    ]
  };

  const socialLinks = [
    { icon: MessageCircle, href: "https://wa.me/917338615564", label: "WhatsApp" },
    { icon: Facebook, href: "https://www.facebook.com/indoin2/", label: "Facebook" },
    { icon: Instagram, href: "https://www.instagram.com/indoin_2002", label: "Instagram" },
    { icon: Linkedin, href: "https://www.linkedin.com/company/indoin-kocon-centre-pvt-ltd/", label: "LinkedIn" }
  ];

  return (
    <footer className="bg-education-navy text-education-light">
      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-12">
          {/* Brand Section */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-3 mb-6">
              <div className="flex items-center justify-center w-12 h-12 bg-gradient-primary rounded-lg">
                <GraduationCap className="w-7 h-7 text-primary-foreground" />
              </div>
              <span className="text-3xl font-bold bg-gradient-to-r from-primary-glow to-accent bg-clip-text text-transparent">
                INDOIN
              </span>
            </div>
            <p className="text-education-light/80 mb-6 leading-relaxed">
              Your trusted partner for Korean university admissions. We bridge the gap between Indian students and world-class Korean education.
            </p>
            
            {/* Contact Info */}
            <div className="space-y-3">
              <div className="flex items-center gap-3 text-sm">
                <Mail className="w-4 h-4 text-accent" />
                <span>koconcentre@gmail.com</span>
              </div>
              <div className="flex items-center gap-3 text-sm">
                <Phone className="w-4 h-4 text-accent" />
                <span>+91 73386 15564</span>
              </div>
              <div className="flex items-center gap-3 text-sm">
                <MapPin className="w-4 h-4 text-accent" />
                <span>3rd Floor, McDonalds Building,490/8, F block, Sahakar Nagar,Bengaluru-560092</span>
              </div>
            </div>
          </div>

          {/* Links Sections */}
          <div className="lg:col-span-3">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {Object.entries(footerLinks).map(([category, links]) => (
                <div key={category}>
                  <h3 className="text-lg font-semibold mb-4 text-primary-glow">{category}</h3>
                  <ul className="space-y-3">
                    {links.map((link) => (
                      <li key={link.label}>
                        <a 
                          href={link.href} 
                          className="text-education-light/70 hover:text-accent transition-colors duration-200 text-sm"
                        >
                          {link.label}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Newsletter Section - Commented Out */}
        {/* <div className="mt-12 pt-8 border-t border-education-light/20">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-6">
            <div className="text-center lg:text-left">
              <h3 className="text-xl font-semibold mb-2">Stay Updated</h3>
              <p className="text-education-light/70">Get the latest updates on Korean universities and application deadlines.</p>
            </div>
            <div className="flex flex-col sm:flex-row gap-3 min-w-[300px]">
              <input 
                type="email" 
                placeholder="Enter your email" 
                className="flex-1 px-4 py-2 rounded-lg bg-education-light/10 border border-education-light/20 text-education-light placeholder:text-education-light/50 focus:outline-none focus:ring-2 focus:ring-accent"
              />
              <Button variant="accent" className="whitespace-nowrap">
                Subscribe
              </Button>
            </div>
          </div>
        </div> */}
      </div>

      {/* Bottom Footer */}
      <div className="border-t border-education-light/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="text-center md:text-left">
              <p className="text-education-light/60 text-sm mb-2">
                © 2002 INDOIN. All rights reserved. Empowering Indian students since 2002.
              </p>
              <p className="text-education-light/60 text-sm">
                Made with ♥ by <a href="https://www.linkedin.com/in/aryanrajputiitm/" target="_blank" rel="noopener noreferrer" className="text-accent hover:text-accent/80 transition-colors">Aryan Rajput</a>
              </p>
            </div>
            
            {/* Social Links */}
            <div className="flex items-center gap-4">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  className="flex items-center justify-center w-9 h-9 bg-education-light/10 hover:bg-accent/20 rounded-lg transition-colors duration-200 group"
                  aria-label={social.label}
                >
                  <social.icon className="w-4 h-4 text-education-light/70 group-hover:text-accent transition-colors" />
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;