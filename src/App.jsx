import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import Hero from './components/sections/Hero';
import Categories from './components/sections/Categories';
import BestSellers from './components/sections/BestSellers';
import Performance from './components/sections/Performance';
import Contact from './components/sections/Contact';

function App() {
  return (
    <div className="min-h-screen bg-dark text-white overflow-x-hidden">
      <Navbar />
      <main>
        <Hero />
        <Categories />
        <BestSellers />
        <Performance />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

export default App;
