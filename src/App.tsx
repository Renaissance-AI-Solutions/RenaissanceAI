import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { EcosystemPage } from './pages/EcosystemPage';
import { SolutionsPage } from './pages/SolutionsPage';
import { LocalPage } from './pages/LocalPage';
import { PricingPage } from './pages/PricingPage';

function App() {
    return (
        <BrowserRouter>
            <Navbar />
            <Routes>
                <Route path="/" element={<EcosystemPage />} />
                <Route path="/solutions" element={<SolutionsPage />} />
                <Route path="/local" element={<LocalPage />} />
                <Route path="/pricing" element={<PricingPage />} />
            </Routes>
            <Footer />
        </BrowserRouter>
    );
}

export default App;
