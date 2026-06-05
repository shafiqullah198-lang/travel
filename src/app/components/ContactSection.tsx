import { motion } from "motion/react";
import { Card } from "./ui/card";
import { Input } from "./ui/input";
import { Textarea } from "./ui/textarea";
import { Button } from "./ui/button";
import { MapPin, Phone, Mail, MessageCircle } from "lucide-react";

export function ContactSection() {
  return (
    <section className="py-20 px-4 bg-white">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
            Get In Touch
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Have questions? We're here to help you plan your perfect journey
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <Card className="p-8 border-0 shadow-xl">
              <h3 className="text-2xl font-bold mb-6 text-gray-800">Send Us a Message</h3>
              <form className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      First Name
                    </label>
                    <Input placeholder="John" className="border-gray-300" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Last Name
                    </label>
                    <Input placeholder="Doe" className="border-gray-300" />
                  </div>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Email Address
                  </label>
                  <Input type="email" placeholder="john@example.com" className="border-gray-300" />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Phone Number
                  </label>
                  <Input type="tel" placeholder="+92 3XX XXXXXXX" className="border-gray-300" />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Message
                  </label>
                  <Textarea 
                    placeholder="Tell us about your dream destination..."
                    rows={5}
                    className="border-gray-300"
                  />
                </div>

                <Button className="w-full bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 border-0 py-6 text-lg">
                  Send Message
                </Button>
              </form>
            </Card>
          </motion.div>

          {/* Contact Info & Map */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-6"
          >
            {/* Contact Cards */}
            <div className="grid grid-cols-1 gap-4">
              {[
                {
                  icon: Phone,
                  title: "Islamabad Office",
                  info: "+92 51 2345678",
                  subInfo: "Mon-Sat 9am-8pm PKT",
                  color: "from-blue-500 to-blue-600"
                },
                {
                  icon: Phone,
                  title: "Lahore Office",
                  info: "+92 42 35678901",
                  subInfo: "Mon-Sat 10am-7pm PKT",
                  color: "from-green-500 to-green-600"
                },
                {
                  icon: Phone,
                  title: "Karachi Office",
                  info: "+92 21 34567890",
                  subInfo: "Mon-Sat 10am-7pm PKT",
                  color: "from-orange-500 to-orange-600"
                },
                {
                  icon: Phone,
                  title: "WhatsApp/Mobile",
                  info: "+92 300 1234567",
                  subInfo: "24/7 Available",
                  color: "from-purple-500 to-purple-600"
                },
                {
                  icon: Mail,
                  title: "Email",
                  info: "info@traveltours.pk",
                  subInfo: "24 ghantay mein jawab",
                  color: "from-pink-500 to-pink-600"
                }
              ].map((contact, index) => (
                <motion.div
                  key={contact.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  whileHover={{ scale: 1.02 }}
                >
                  <Card className="p-6 border-0 shadow-lg hover:shadow-xl transition-all duration-300">
                    <div className="flex items-start gap-4">
                      <div className={`bg-gradient-to-br ${contact.color} w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0`}>
                        <contact.icon className="text-white" size={24} />
                      </div>
                      <div>
                        <h4 className="font-semibold text-gray-800 mb-1">{contact.title}</h4>
                        <p className="text-gray-700">{contact.info}</p>
                        <p className="text-sm text-gray-500 mt-1">{contact.subInfo}</p>
                      </div>
                    </div>
                  </Card>
                </motion.div>
              ))}
            </div>

            {/* WhatsApp Button */}
            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Button className="w-full bg-green-500 hover:bg-green-600 border-0 py-6 text-lg shadow-lg">
                <MessageCircle size={24} className="mr-2" />
                Chat on WhatsApp
              </Button>
            </motion.div>

            {/* Map */}
            <Card className="overflow-hidden border-0 shadow-xl">
              <div className="relative h-64 bg-gradient-to-br from-purple-100 to-blue-100">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d212270.5667881463!2d72.8558034!3d33.6156892!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x38dfbfd07891722f%3A0x6059515c3bdb02b6!2sIslamabad%2C%20Pakistan!5e0!3m2!1sen!2s!4v1234567890123!5m2!1sen!2s"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="w-full h-full"
                />
              </div>
            </Card>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
