import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import WhyChoose from "./components/WhyChoose";
import Footer from "./components/Footer";

export default function Home() {
  return (
    <main className="bg-[#f5f7fc] min-h-screen">
      <Navbar />
      <Hero />
      <WhyChoose />
      <Footer />
    </main>
  );
}