import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { HomePage } from './pages/HomePage';
import { LocalPage } from './pages/LocalPage';
import { PricingPage } from './pages/PricingPage';

function App() {
    return (
        <BrowserRouter>
            <Navbar />
            <Routes>
                <Route path="/" element={<HomePage />} />
                <Route path="/local" element={<LocalPage />} />
                <Route path="/pricing" element={<PricingPage />} />
            </Routes>
            <Footer />
        </BrowserRouter>
    );
}

export default App;
