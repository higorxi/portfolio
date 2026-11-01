import { Header } from "@/components/header";
import { Hero } from "@/components/hero";
import { Revi } from "@/components/revi";
import { Experience } from "@/components/experience";
import { Projects } from "@/components/projects";
import { Contact } from "@/components/contact";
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
        <Contact />
      </main>
      <Footer />
    </>
  );
}
