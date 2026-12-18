import { Hero } from '../components/Hero';
import { Services } from '../components/Services';
import { VoiceAIInfographic } from '../components/VoiceAIInfographic';
import { LocalLLM } from '../components/LocalLLM';
import { WhyUs } from '../components/WhyUs';
import { Testimonials } from '../components/Testimonials';
import { LeadFunnel } from '../components/LeadFunnel';
import { usePageMeta } from '../hooks/usePageMeta';

export function SolutionsPage() {
    usePageMeta(
        'Renaissance AI Solutions — AI Automation, Custom Software & HIPAA-Ready Local LLMs',
        'Bespoke AI automation, custom software, voice AI agents, and local LLM deployments engineered for HIPAA compliance. A decade of biotech engineering expertise.'
    );
    return (
        <main id="main-content" tabIndex={-1}>
            <Hero />
            <Services />
            <VoiceAIInfographic />
            <LocalLLM />
            <WhyUs />
            <Testimonials />
            <LeadFunnel />
        </main>
    );
}
