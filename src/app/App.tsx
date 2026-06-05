import { Navbar } from "./components/Navbar";
import { Hero } from "./components/Hero";
import { FeaturedDestinations } from "./components/FeaturedDestinations";
import { TourPackages } from "./components/TourPackages";
import { WhyChooseUs } from "./components/WhyChooseUs";
import { TravelGallery } from "./components/TravelGallery";
import { CustomerReviews } from "./components/CustomerReviews";
import { TravelProcess } from "./components/TravelProcess";
import { TravelBlog } from "./components/TravelBlog";
import { ContactSection } from "./components/ContactSection";
import { Footer } from "./components/Footer";

export default function App() {
  return (
    <div className="min-h-screen bg-white overflow-x-hidden">
      <Navbar />
      <Hero />
      <FeaturedDestinations />
      <TourPackages />
      <WhyChooseUs />
      <TravelGallery />
      <CustomerReviews />
      <TravelProcess />
      <TravelBlog />
      <ContactSection />
      <Footer />
    </div>
  );
}
