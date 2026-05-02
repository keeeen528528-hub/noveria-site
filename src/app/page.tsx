import About from "@/components/About";
import Company from "@/components/Company";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Message from "@/components/Message";
import Services from "@/components/Services";
import Values from "@/components/Values";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <About />
        <Services />
        <Values />
        <Message />
        <Company />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
