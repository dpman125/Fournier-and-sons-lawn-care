import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Services from './components/Services';
import Pricing from './components/Pricing';
import Payment from './components/Payment';
import FAQ from './components/FAQ';
import Contact from './components/Contact';
import Footer from './components/Footer';

function App() {
    return (
        <div className="app">
            <Navbar />
            <Hero />
            <Services />
            <Pricing />
            <Payment />
            <FAQ />
            <Contact />
            <Footer />
        </div>
    );
}

export default App;
