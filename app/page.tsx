import { About, Contact, Experience, Footer, Header, Hero, HowIWork, Marquee, Projects, Skills } from "@/components/site/sections"
import SiteEngine from "@/components/site/engine"
import Chatbot from "@/components/site/chatbot"

export default function Home() {
  return (
    <>
      <Header />
      <main id="top" tabIndex={-1}>
        <Hero />
        <Marquee />
        <About />
        <Skills />
        <Projects />
        <HowIWork />
        <Experience />
        <Contact />
      </main>
      <Footer />
      <SiteEngine />
      <Chatbot />
    </>
  )
}
