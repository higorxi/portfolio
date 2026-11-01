import { Header } from "@/components/header";
import { Hero } from "@/components/hero";
import { Revi } from "@/components/revi";
import { Experience } from "@/components/experience";
import { Projects } from "@/components/projects";
import { Stack } from "@/components/stack";
import { Writing } from "@/components/writing";
import { Contact } from "@/components/contact";
import { CartDemo } from "@/components/cart-demo";
import { Footer } from "@/components/footer";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Revi />
        <Experience />
        <Projects />
        <Stack />
        <Writing />
        <Contact />
      </main>
      <Footer />
      <CartDemo />
    </>
  );
}
