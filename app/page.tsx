import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import Ticker from "@/components/Ticker";
import Products from "@/components/Products";
import Capabilities from "@/components/Capabilities";
import Audience from "@/components/Audience";
import Scope from "@/components/Scope";
import CTA from "@/components/CTA";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <Ticker />
        <Products />
        <Capabilities />
        <Audience />
        <Scope />
        <CTA />
      </main>
      <Footer />
    </>
  );
}
