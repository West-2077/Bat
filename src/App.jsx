import { Hero } from "./_componente/hero";
import { About } from "./_componente/about";
import { Services } from "./_componente/services";
import { Testimonials } from "./_componente/testimonials";
import { Footer } from "./_componente/footer";

export default function Home(){
  return(
    <main>
      <Hero />
      <About />
      <Services />
      <Testimonials/>
      <Footer/>

    </main>
  )
}