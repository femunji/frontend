import React from "react";
import "./App.css";
import { Toaster } from "./components/ui/sonner";
import Header from "./components/Header";
import Hero from "./components/Hero";
import About from "./components/About";
import Lessons from "./components/Lessons";
import Gallery from "./components/Gallery";
import Testimonials from "./components/Testimonials";
import CustomSection from "./components/CustomSection";
import GoogleMap from "./components/GoogleMap";
import Booking from "./components/Booking";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

function App() {
  const scrollToBooking = () => {
    const bookingSection = document.getElementById('booking');
    bookingSection?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="App">
      <Toaster position="top-right" richColors />
      <Header onBookingClick={scrollToBooking} />
      <Hero onBookingClick={scrollToBooking} />
      <About />
      <Lessons onBookingClick={scrollToBooking} />
      <Gallery />
      <Testimonials />
      <CustomSection />
      <GoogleMap />
      <Booking />
      <Contact />
      <Footer />
    </div>
  );
}

export default App;