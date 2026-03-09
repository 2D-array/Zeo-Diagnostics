/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Products from './components/Products';
import Services from './components/Services';
import Reviews from './components/Reviews';
import Contact from './components/Contact';
import Footer from './components/Footer';
import { ThemeProvider } from './components/ThemeProvider';
import CustomCursor from './components/CustomCursor';
import VideoSection from './components/VideoSection';

export default function App() {
  return (
    <ThemeProvider>
      <div className="min-h-screen bg-bg-base text-text-base selection:bg-primary-500/30">
        <CustomCursor />
        <Navbar />
        <main>
          <Hero />
          <About />
          <Products />
          <VideoSection />
          <Services />
          <Reviews />
          <Contact />
        </main>
        <Footer />
      </div>
    </ThemeProvider>
  );
}
