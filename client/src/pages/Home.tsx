import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Solutions from "@/components/Solutions";
import Technology from "@/components/Technology";
import Vision from "@/components/Vision";
import Partners from "@/components/Partners";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        <Hero />
        <Solutions />
        <Technology />
        <Vision />
        <Partners />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}