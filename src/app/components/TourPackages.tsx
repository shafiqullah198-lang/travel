import { motion } from "motion/react";
import { Card } from "./ui/card";
import { Users, Heart, Mountain, Crown, UsersRound, Check, Moon, Star } from "lucide-react";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";

const packages = [
  {
    icon: Moon,
    name: "Umra Packages",
    description: "Sacred journey to Makkah and Madinah with complete guidance",
    image: "https://images.unsplash.com/photo-1591604466107-ec97de577aff?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtYWtrYWglMjBrYWFiYXxlbnwwfHx8fDE3MzM0MjA4MDB8MA&ixlib=rb-4.1.0&q=80&w=1080",
    price: "PKR 350,000",
    duration: "15 Days",
    features: ["5-star hotels near Haram", "Ziyarat tours included", "Visa processing", "Experienced guides"],
    popular: true
  },
  {
    icon: Star,
    name: "Hajj Packages",
    description: "Complete Hajj experience with premium services and accommodation",
    image: "https://images.unsplash.com/photo-1542816417-0983c9c9ad53?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxrYWFiYSUyMGhhcmFtfGVufDB8fHx8MTczMzQyMDgwMHww&ixlib=rb-4.1.0&q=80&w=1080",
    price: "PKR 950,000",
    duration: "40 Days",
    features: ["Premium Makkah hotels", "Mina & Arafat camps", "Complete Hajj training", "24/7 support"],
    popular: true
  },
  {
    icon: Users,
    name: "Family Tours",
    description: "Create lasting memories with your loved ones",
    image: "https://images.unsplash.com/photo-1475503572774-15a45e5d60b9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmYW1pbHklMjB2YWNhdGlvbiUyMHRyYXZlbHxlbnwxfHx8fDE3ODA2NTcyOTJ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    price: "PKR 420,000",
    duration: "7 Days",
    features: ["Kid-friendly activities", "Family suites", "All meals included", "Tour guide"],
    popular: false
  },
  {
    icon: Heart,
    name: "Honeymoon Packages",
    description: "Romantic escapes for couples in love",
    image: "https://images.unsplash.com/photo-1615966650071-855b15f29ad1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxob25leW1vb24lMjBjb3VwbGUlMjBiZWFjaHxlbnwxfHx8fDE3ODA2NTcyOTN8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    price: "PKR 645,000",
    duration: "10 Days",
    features: ["Private villa", "Candlelight dinners", "Spa treatments", "Photography"],
    popular: false
  },
  {
    icon: Mountain,
    name: "Adventure Trips",
    description: "Thrilling experiences for adrenaline seekers",
    image: "https://images.unsplash.com/photo-1551632811-561732d1e306?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhZHZlbnR1cmUlMjBtb3VudGFpbiUyMGhpa2luZ3xlbnwxfHx8fDE3ODA2MTEwNjl8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    price: "PKR 505,000",
    duration: "8 Days",
    features: ["Hiking & trekking", "Mountain climbing", "Safety equipment", "Expert guides"],
    popular: false
  },
  {
    icon: Crown,
    name: "Luxury Escapes",
    description: "Premium experiences in world-class resorts",
    image: "https://images.unsplash.com/photo-1605537964076-3cb0ea2ff329?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjByZXNvcnQlMjBpbmZpbml0eSUyMHBvb2x8ZW58MXx8fHwxNzgwNjU3MjkzfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    price: "PKR 1,120,000",
    duration: "12 Days",
    features: ["5-star hotels", "Private transfers", "Fine dining", "Concierge service"],
    popular: false
  }
];

export function TourPackages() {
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
            Popular Tour Packages
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Choose from our carefully curated tour packages designed for every type of traveler
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {packages.map((pkg, index) => (
            <motion.div
              key={pkg.name}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <Card className={`relative overflow-hidden border-0 shadow-xl hover:shadow-2xl transition-all duration-300 ${pkg.popular ? 'ring-2 ring-purple-500' : ''}`}>
                {pkg.popular && (
                  <Badge className="absolute top-4 right-4 z-10 bg-gradient-to-r from-purple-600 to-blue-600 border-0">
                    Most Popular
                  </Badge>
                )}
                
                <div className="relative h-56 overflow-hidden">
                  <img
                    src={pkg.image}
                    alt={pkg.name}
                    className="w-full h-full object-cover hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent" />
                  <div className="absolute bottom-4 left-4 flex items-center gap-3">
                    <div className="bg-white/20 backdrop-blur-md rounded-full p-3">
                      <pkg.icon className="text-white" size={24} />
                    </div>
                    <div className="text-white">
                      <h3 className="text-xl font-bold">{pkg.name}</h3>
                      <p className="text-sm text-white/90">{pkg.duration}</p>
                    </div>
                  </div>
                </div>

                <div className="p-6">
                  <p className="text-gray-600 mb-4">{pkg.description}</p>
                  
                  <div className="space-y-2 mb-6">
                    {pkg.features.map((feature) => (
                      <div key={feature} className="flex items-center gap-2 text-sm text-gray-700">
                        <Check size={16} className="text-green-500" />
                        <span>{feature}</span>
                      </div>
                    ))}
                  </div>

                  <div className="flex items-center justify-between pt-4 border-t">
                    <div>
                      <p className="text-sm text-gray-500">Starting from</p>
                      <p className="text-2xl font-bold text-purple-600">{pkg.price}</p>
                    </div>
                    <Button className="bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 border-0">
                      Book Now
                    </Button>
                  </div>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
