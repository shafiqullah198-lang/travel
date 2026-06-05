import { motion } from "motion/react";
import { Card } from "./ui/card";
import { Star, Quote } from "lucide-react";
import { Avatar, AvatarFallback } from "./ui/avatar";

const reviews = [
  {
    name: "Sarah Johnson",
    location: "New York, USA",
    rating: 5,
    text: "Our trip to Maldives was absolutely incredible! Every detail was perfectly planned. The resort was stunning and the service was impeccable.",
    initials: "SJ",
    color: "bg-purple-500"
  },
  {
    name: "Michael Chen",
    location: "Singapore",
    rating: 5,
    text: "Best travel agency I've ever worked with! The Switzerland tour was breathtaking. Our guide was knowledgeable and the accommodations were top-notch.",
    initials: "MC",
    color: "bg-blue-500"
  },
  {
    name: "Emma Williams",
    location: "London, UK",
    rating: 5,
    text: "The Dubai experience exceeded all expectations! From the luxury hotels to the desert safari, everything was magical. Highly recommend!",
    initials: "EW",
    color: "bg-pink-500"
  },
  {
    name: "David Martinez",
    location: "Madrid, Spain",
    rating: 5,
    text: "Our family had an amazing time in Thailand! Kid-friendly activities, beautiful beaches, and excellent customer support throughout the trip.",
    initials: "DM",
    color: "bg-green-500"
  },
  {
    name: "Sophia Anderson",
    location: "Sydney, Australia",
    rating: 5,
    text: "The honeymoon package in Bali was perfect! Romantic settings, private villa, and unforgettable experiences. Thank you for making it special!",
    initials: "SA",
    color: "bg-orange-500"
  },
  {
    name: "James Wilson",
    location: "Toronto, Canada",
    rating: 5,
    text: "Adventure trip to the Alps was phenomenal! Professional guides, safety first approach, and breathtaking views. Worth every penny!",
    initials: "JW",
    color: "bg-cyan-500"
  }
];

export function CustomerReviews() {
  return (
    <section className="py-20 px-4 bg-gradient-to-b from-purple-50 to-white">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
            Customer Reviews
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Hear what our travelers have to say about their unforgettable journeys
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {reviews.map((review, index) => (
            <motion.div
              key={review.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -5 }}
            >
              <Card className="p-6 h-full border-0 shadow-lg hover:shadow-xl transition-all duration-300 relative overflow-hidden">
                <Quote className="absolute top-4 right-4 text-purple-200 opacity-50" size={48} />
                
                <div className="flex items-center gap-4 mb-4 relative z-10">
                  <Avatar className="h-12 w-12">
                    <AvatarFallback className={`${review.color} text-white`}>
                      {review.initials}
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <h4 className="font-semibold text-gray-800">{review.name}</h4>
                    <p className="text-sm text-gray-500">{review.location}</p>
                  </div>
                </div>

                <div className="flex gap-1 mb-4">
                  {[...Array(review.rating)].map((_, i) => (
                    <Star key={i} size={16} className="fill-yellow-400 text-yellow-400" />
                  ))}
                </div>

                <p className="text-gray-600 leading-relaxed">{review.text}</p>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Overall Rating */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-16 text-center"
        >
          <Card className="inline-block p-8 border-0 shadow-xl bg-gradient-to-br from-purple-50 to-blue-50">
            <div className="flex items-center gap-6">
              <div>
                <div className="text-6xl font-bold bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
                  4.9
                </div>
                <div className="flex gap-1 mt-2">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} size={20} className="fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
              </div>
              <div className="text-left border-l pl-6">
                <p className="text-2xl font-semibold text-gray-800">Excellent</p>
                <p className="text-gray-600">Based on 15,000+ reviews</p>
              </div>
            </div>
          </Card>
        </motion.div>
      </div>
    </section>
  );
}
