import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { Services } from './components/Services';
import { VoiceAIInfographic } from './components/VoiceAIInfographic';
import { LocalLLM } from './components/LocalLLM';
import { WhyUs } from './components/WhyUs';
import { LeadFunnel } from './components/LeadFunnel';
import { Footer } from './components/Footer';

function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Services />
        <VoiceAIInfographic />
        <LocalLLM />
        <WhyUs />
        <LeadFunnel />
      </main>
      <Footer />
    </>
  );
}

export default App;
