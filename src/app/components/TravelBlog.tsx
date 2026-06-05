import { motion } from "motion/react";
import { Card } from "./ui/card";
import { Calendar, Clock, ArrowRight } from "lucide-react";
import { Button } from "./ui/button";

const blogPosts = [
  {
    title: "10 Essential Travel Tips for First-Time Travelers",
    excerpt: "Planning your first international trip? Here are essential tips to make your journey smooth and memorable.",
    image: "https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=800&auto=format&fit=crop",
    category: "Travel Tips",
    date: "May 28, 2026",
    readTime: "5 min read",
    author: "Sarah Johnson"
  },
  {
    title: "Complete Guide to European Visa Requirements",
    excerpt: "Everything you need to know about obtaining visas for popular European destinations in 2026.",
    image: "https://images.unsplash.com/photo-1436491865332-7a61a109cc05?w=800&auto=format&fit=crop",
    category: "Visa Information",
    date: "May 25, 2026",
    readTime: "8 min read",
    author: "Michael Chen"
  },
  {
    title: "Budget Travel: Explore the World for Less",
    excerpt: "Discover how to travel to amazing destinations without breaking the bank with these money-saving strategies.",
    image: "https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?w=800&auto=format&fit=crop",
    category: "Budget Travel",
    date: "May 22, 2026",
    readTime: "6 min read",
    author: "Emma Williams"
  },
  {
    title: "Best Destinations for Solo Female Travelers",
    excerpt: "Safe, welcoming, and empowering destinations perfect for women traveling alone.",
    image: "https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?w=800&auto=format&fit=crop",
    category: "Destination Guides",
    date: "May 20, 2026",
    readTime: "7 min read",
    author: "Sophia Anderson"
  }
];

export function TravelBlog() {
  return (
    <section className="py-20 px-4 bg-gradient-to-b from-white to-purple-50">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
            Latest Travel Blog
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Expert advice, destination guides, and insider tips for your next adventure
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {blogPosts.map((post, index) => (
            <motion.div
              key={post.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -10 }}
            >
              <Card className="overflow-hidden border-0 shadow-lg hover:shadow-2xl transition-all duration-300 h-full flex flex-col">
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={post.image}
                    alt={post.title}
                    className="w-full h-full object-cover hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute top-4 left-4">
                    <span className="bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-semibold text-purple-600">
                      {post.category}
                    </span>
                  </div>
                </div>

                <div className="p-6 flex flex-col flex-grow">
                  <div className="flex items-center gap-4 text-sm text-gray-500 mb-3">
                    <div className="flex items-center gap-1">
                      <Calendar size={14} />
                      <span>{post.date}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Clock size={14} />
                      <span>{post.readTime}</span>
                    </div>
                  </div>

                  <h3 className="text-xl font-bold mb-3 text-gray-800 line-clamp-2">
                    {post.title}
                  </h3>
                  
                  <p className="text-gray-600 text-sm mb-4 line-clamp-3 flex-grow">
                    {post.excerpt}
                  </p>

                  <div className="flex items-center justify-between pt-4 border-t">
                    <span className="text-sm text-gray-500">{post.author}</span>
                    <Button variant="ghost" size="sm" className="text-purple-600 hover:text-purple-700 p-0">
                      Read More
                      <ArrowRight size={16} className="ml-1" />
                    </Button>
                  </div>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="text-center mt-12"
        >
          <Button 
            size="lg" 
            variant="outline" 
            className="border-purple-600 text-purple-600 hover:bg-purple-600 hover:text-white"
          >
            View All Articles
            <ArrowRight size={20} className="ml-2" />
          </Button>
        </motion.div>
      </div>
    </section>
  );
}
