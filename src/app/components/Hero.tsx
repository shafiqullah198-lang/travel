import { motion } from "motion/react";
import { Search, MapPin, Calendar, Users } from "lucide-react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import heroVideo from "../../imports/5_Trending_DIY_Gift_Ideas_for_2026_-_Pin-1120903794763382677.mp4";

export function Hero() {
  return (
    <div className="relative h-screen overflow-hidden">
      {/* Video Background with gradient overlay */}
      <div className="absolute inset-0">
        <video
          autoPlay
          loop
          muted
          playsInline
          className="w-full h-full object-cover"
          src={heroVideo}
        />
        <div className="absolute inset-0 bg-gradient-to-br from-black/60 via-purple-900/40 to-blue-900/50" />
      </div>

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center justify-center h-full px-4 text-center">
        {/* Dark gradient overlay behind text for readability */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-black/60 pointer-events-none" />

        <div className="relative z-10 max-w-[700px] mx-auto">
          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: "easeOut" }}
            className="text-[48px] md:text-[72px] font-extrabold text-white mb-6 leading-[1.1] tracking-tight"
            style={{ fontWeight: 800 }}
          >
            Discover Your Next Adventure
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.2, ease: "easeOut" }}
            className="text-[18px] md:text-[22px] text-white mb-12 leading-relaxed"
          >
            Explore breathtaking destinations, exclusive travel packages, and unforgettable experiences across the globe.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.4, ease: "easeOut" }}
            className="flex flex-wrap justify-center gap-5 mb-16"
          >
            <Button size="lg" className="bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white border-0 px-10 py-7 text-lg shadow-2xl hover:shadow-purple-500/50 transition-all duration-300">
              Explore Tours
            </Button>
            <Button size="lg" variant="outline" className="bg-white/15 backdrop-blur-md border-white/40 text-white hover:bg-white/25 px-10 py-7 text-lg shadow-xl transition-all duration-300">
              Plan My Trip
            </Button>
          </motion.div>
        </div>

        {/* Premium Search Bar */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.6, ease: "easeOut" }}
          className="relative z-10 w-full max-w-4xl bg-white/15 backdrop-blur-2xl rounded-3xl p-8 border border-white/30 shadow-2xl"
        >
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <div className="flex flex-col gap-2">
              <label className="text-white/90 text-sm font-medium ml-1">Destination</label>
              <div className="flex items-center gap-3 bg-white/20 rounded-xl px-5 py-4 border border-white/30 hover:bg-white/25 transition-all duration-300">
                <MapPin className="text-white" size={20} />
                <Input
                  placeholder="Where to?"
                  className="bg-transparent border-0 text-white placeholder:text-white/70 focus-visible:ring-0 focus-visible:ring-offset-0 p-0"
                />
              </div>
            </div>

            <div className="flex flex-col gap-2">
              <label className="text-white/90 text-sm font-medium ml-1">Check-in Date</label>
              <div className="flex items-center gap-3 bg-white/20 rounded-xl px-5 py-4 border border-white/30 hover:bg-white/25 transition-all duration-300">
                <Calendar className="text-white" size={20} />
                <Input
                  type="date"
                  placeholder="Add dates"
                  className="bg-transparent border-0 text-white placeholder:text-white/70 focus-visible:ring-0 focus-visible:ring-offset-0 p-0"
                />
              </div>
            </div>

            <div className="flex flex-col gap-2">
              <label className="text-white/90 text-sm font-medium ml-1">Guests</label>
              <div className="flex items-center gap-3 bg-white/20 rounded-xl px-5 py-4 border border-white/30 hover:bg-white/25 transition-all duration-300">
                <Users className="text-white" size={20} />
                <Input
                  type="number"
                  placeholder="Add guests"
                  className="bg-transparent border-0 text-white placeholder:text-white/70 focus-visible:ring-0 focus-visible:ring-offset-0 p-0"
                />
              </div>
            </div>

            <div className="flex flex-col gap-2">
              <label className="text-white/90 text-sm font-medium ml-1 opacity-0">Search</label>
              <Button className="bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white border-0 h-[56px] rounded-xl shadow-lg hover:shadow-purple-500/50 transition-all duration-300 text-base font-semibold">
                <Search size={20} className="mr-2" />
                Search
              </Button>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
