import { motion } from "motion/react";
import { Facebook, Twitter, Instagram, Youtube, Mail, Plane } from "lucide-react";
import { Input } from "./ui/input";
import { Button } from "./ui/button";

export function Footer() {
  return (
    <footer className="bg-gradient-to-br from-gray-900 via-purple-900 to-blue-900 text-white">
      {/* Newsletter Section */}
      <div className="border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 py-12">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div>
              <h3 className="text-2xl font-bold mb-2">Subscribe to Our Newsletter</h3>
              <p className="text-white/80">Get the latest travel deals and destination guides</p>
            </div>
            <div className="flex gap-2 w-full md:w-auto">
              <Input
                type="email"
                placeholder="Enter your email"
                className="bg-white/10 border-white/20 text-white placeholder:text-white/60 focus-visible:ring-white/50 min-w-[300px]"
              />
              <Button className="bg-white text-purple-600 hover:bg-white/90">
                <Mail size={20} className="mr-2" />
                Subscribe
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          {/* Company Info */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="bg-gradient-to-br from-purple-500 to-blue-500 w-10 h-10 rounded-lg flex items-center justify-center">
                <Plane className="text-white" size={24} />
              </div>
              <span className="text-2xl font-bold">TravelTours</span>
            </div>
            <p className="text-white/70 mb-4">
              Pakistan ka bharosemand travel partner. Umra, Hajj aur duniya bhar ke safar ke liye best packages.
            </p>
            <div className="space-y-2 text-white/80 text-sm mb-4">
              <p>📞 +92 51 2345678 (Islamabad)</p>
              <p>📱 +92 300 1234567 (WhatsApp)</p>
              <p>📧 info@traveltours.pk</p>
              <p>📍 F-7 Markaz, Islamabad</p>
            </div>
            <div className="flex gap-3">
              {[Facebook, Twitter, Instagram, Youtube].map((Icon, index) => (
                <motion.a
                  key={index}
                  href="#"
                  whileHover={{ scale: 1.1, y: -2 }}
                  className="bg-white/10 hover:bg-white/20 w-10 h-10 rounded-full flex items-center justify-center transition-colors"
                >
                  <Icon size={20} />
                </motion.a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-3">
              {["About Us", "Our Team", "Careers", "Press & Media", "Privacy Policy", "Terms & Conditions"].map((link) => (
                <li key={link}>
                  <a href="#" className="text-white/70 hover:text-white transition-colors flex items-center gap-2 group">
                    <span className="w-0 group-hover:w-2 h-0.5 bg-purple-400 transition-all" />
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Tour Packages */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Tour Packages</h4>
            <ul className="space-y-3">
              {["Umra Packages", "Hajj Packages", "Family Tours", "Honeymoon Packages", "Adventure Trips", "Luxury Escapes"].map((tour) => (
                <li key={tour}>
                  <a href="#" className="text-white/70 hover:text-white transition-colors flex items-center gap-2 group">
                    <span className="w-0 group-hover:w-2 h-0.5 bg-blue-400 transition-all" />
                    {tour}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Destinations */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Popular Destinations</h4>
            <ul className="space-y-3">
              {["Dubai", "Turkey", "Maldives", "Switzerland", "Thailand", "Bali"].map((dest) => (
                <li key={dest}>
                  <a href="#" className="text-white/70 hover:text-white transition-colors flex items-center gap-2 group">
                    <span className="w-0 group-hover:w-2 h-0.5 bg-pink-400 transition-all" />
                    {dest}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-white/10 pt-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-white/60 text-sm">
              © 2026 TravelTours Pakistan. All rights reserved. Licensed by Ministry of Religious Affairs & Tourism.
            </p>
            <div className="flex gap-6 text-sm text-white/60">
              <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
              <a href="#" className="hover:text-white transition-colors">Refund Policy</a>
            </div>
          </div>
        </div>
      </div>

      {/* Decorative Elements */}
      <div className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-purple-500 via-blue-500 to-pink-500" />
    </footer>
  );
}
