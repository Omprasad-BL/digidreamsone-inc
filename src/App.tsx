import { CtaBanner } from './components/CtaBanner'
import { Footer } from './components/Footer'
import { Header } from './components/Header'
import { Hero } from './components/Hero'
import { Introduction } from './components/Introduction'
import { Partnership } from './components/Partnership'
import { Process } from './components/Process'
import { Services } from './components/Services'
import { Statistics } from './components/Statistics'
import { WhyChoose } from './components/WhyChoose'

export function App() {
  return (
    <>
      <Header />
      <main id="main-content">
        <Hero />
        <Introduction />
        <Services />
        <Statistics />
        <WhyChoose />
        <Process />
        <CtaBanner />
        <Partnership />
      </main>
      <Footer />
    </>
  )
}

export default App
