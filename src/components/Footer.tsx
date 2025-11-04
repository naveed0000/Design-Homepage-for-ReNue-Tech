import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Linkedin, Youtube, Instagram, Mail } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-gradient-to-b from-white to-[#FAFAFA] border-t border-[rgba(0,0,0,0.08)] pt-12 sm:pt-16 pb-6 sm:pb-8">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-8 sm:gap-10 lg:gap-12 mb-8 sm:mb-12">
          {/* Brand Column */}
          <div className="sm:col-span-2 lg:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 bg-gradient-to-br from-[#C9C9C9] to-[#E0E0E0] rounded-lg flex items-center justify-center">
                <span className="text-[#0056FF]" style={{ fontSize: '20px', fontWeight: 600 }}>R</span>
              </div>
              <span className="text-[#1C1C1C]" style={{ fontSize: '18px', fontWeight: 600 }}>
                ReNue Tech
              </span>
            </div>
            <p className="text-[#717182] mb-6" style={{ fontSize: '14px', lineHeight: 1.6 }}>
              India's trusted platform for certified refurbished technology. Premium quality at affordable prices.
            </p>
            <div className="flex gap-3">
              <a
                href="#"
                className="w-10 h-10 rounded-lg bg-white border border-[rgba(0,0,0,0.08)] hover:border-[#0056FF] flex items-center justify-center transition-colors group"
              >
                <Linkedin className="w-5 h-5 text-[#717182] group-hover:text-[#0056FF]" />
              </a>
              <a
                href="#"
                className="w-10 h-10 rounded-lg bg-white border border-[rgba(0,0,0,0.08)] hover:border-[#0056FF] flex items-center justify-center transition-colors group"
              >
                <Youtube className="w-5 h-5 text-[#717182] group-hover:text-[#0056FF]" />
              </a>
              <a
                href="#"
                className="w-10 h-10 rounded-lg bg-white border border-[rgba(0,0,0,0.08)] hover:border-[#0056FF] flex items-center justify-center transition-colors group"
              >
                <Instagram className="w-5 h-5 text-[#717182] group-hover:text-[#0056FF]" />
              </a>
            </div>
          </div>

          {/* Company Links */}
          <div>
            <h4 className="text-[#1C1C1C] mb-4" style={{ fontSize: '16px', fontWeight: 600 }}>
              Company
            </h4>
            <ul className="space-y-3">
              {['About Us', 'Careers', 'Refurbishment Process', 'Press & Media'].map((link) => (
                <li key={link}>
                  <a
                    href="#"
                    className="text-[#717182] hover:text-[#0056FF] transition-colors"
                    style={{ fontSize: '14px' }}
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Support Links */}
          <div>
            <h4 className="text-[#1C1C1C] mb-4" style={{ fontSize: '16px', fontWeight: 600 }}>
              Support
            </h4>
            <ul className="space-y-3">
              {['Warranty Information', 'Returns & Refunds', 'FAQs', 'Contact Us'].map((link) => (
                <li key={link}>
                  <a
                    href="#"
                    className="text-[#717182] hover:text-[#0056FF] transition-colors"
                    style={{ fontSize: '14px' }}
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Business Links */}
          <div>
            <h4 className="text-[#1C1C1C] mb-4" style={{ fontSize: '16px', fontWeight: 600 }}>
              Business
            </h4>
            <ul className="space-y-3">
              {['Partner with Us', 'Corporate Accounts', 'Bulk Orders', 'Enterprise Solutions'].map((link) => (
                <li key={link}>
                  <a
                    href="#"
                    className="text-[#717182] hover:text-[#0056FF] transition-colors"
                    style={{ fontSize: '14px' }}
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="text-[#1C1C1C] mb-4" style={{ fontSize: '16px', fontWeight: 600 }}>
              Stay Updated
            </h4>
            <p className="text-[#717182] mb-4" style={{ fontSize: '14px' }}>
              Get the latest deals and tech insights delivered to your inbox.
            </p>
            <div className="flex gap-2">
              <Input
                type="email"
                placeholder="Your email"
                className="bg-white border-[rgba(0,0,0,0.08)] focus:border-[#0056FF] rounded-lg"
              />
              <Button className="bg-[#0056FF] hover:bg-[#0046DD] text-white rounded-lg px-4">
                <Mail className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="h-px bg-gradient-to-r from-transparent via-[rgba(0,0,0,0.08)] to-transparent mb-8" />

        {/* Bottom Bar */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-[#717182]" style={{ fontSize: '14px' }}>
            © 2025 ReNue Tech. All rights reserved.
          </p>
          <div className="flex gap-6">
            <a href="#" className="text-[#717182] hover:text-[#0056FF] transition-colors" style={{ fontSize: '14px' }}>
              Privacy Policy
            </a>
            <a href="#" className="text-[#717182] hover:text-[#0056FF] transition-colors" style={{ fontSize: '14px' }}>
              Terms of Service
            </a>
            <a href="#" className="text-[#717182] hover:text-[#0056FF] transition-colors" style={{ fontSize: '14px' }}>
              Cookie Policy
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
