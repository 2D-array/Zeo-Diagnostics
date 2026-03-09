import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Menu, X, Activity, Moon, Sun, Palette } from 'lucide-react';
import { useTheme } from './ThemeProvider';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isThemeMenuOpen, setIsThemeMenuOpen] = useState(false);
  const { theme, setTheme, colorTheme, setColorTheme } = useTheme();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Products', href: '#products' },
    { name: 'Services', href: '#services' },
    { name: 'Reviews', href: '#reviews' },
    { name: 'Contact', href: '#contact' },
  ];

  const toggleTheme = () => {
    setTheme(theme === 'dark' ? 'light' : 'dark');
  };

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? 'glass py-3' : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <motion.div
              initial={{ rotate: -180, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              transition={{ duration: 0.8, type: 'spring' }}
            >
              <Activity className="w-8 h-8 text-primary-500" />
            </motion.div>
            <motion.span
              initial={{ x: -20, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="text-2xl font-bold tracking-tight text-text-base"
            >
              Zeo <span className="text-gradient">Diagnostics</span>
            </motion.span>
          </div>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map((link, index) => (
              <motion.a
                key={link.name}
                href={link.href}
                initial={{ y: -20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.3, delay: 0.1 * index }}
                className="text-sm font-medium text-text-muted hover:text-primary-500 transition-colors"
              >
                {link.name}
              </motion.a>
            ))}
            
            <div className="flex items-center gap-4 border-l border-border pl-4">
              <button 
                onClick={toggleTheme}
                className="p-2 rounded-full hover:bg-bg-surface text-text-muted hover:text-primary-500 transition-colors"
              >
                {theme === 'dark' ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
              </button>
              
              <div className="relative">
                <button 
                  onClick={() => setIsThemeMenuOpen(!isThemeMenuOpen)}
                  className="p-2 rounded-full hover:bg-bg-surface text-text-muted hover:text-primary-500 transition-colors"
                >
                  <Palette className="w-5 h-5" />
                </button>
                
                {isThemeMenuOpen && (
                  <div className="absolute right-0 mt-2 w-32 glass-card rounded-xl overflow-hidden py-2 shadow-xl">
                    <button 
                      onClick={() => { setColorTheme('sky'); setIsThemeMenuOpen(false); }}
                      className={`w-full text-left px-4 py-2 text-sm flex items-center gap-2 hover:bg-bg-surface ${colorTheme === 'sky' ? 'text-blue-500 font-bold' : 'text-text-base'}`}
                    >
                      <div className="w-3 h-3 rounded-full bg-blue-500"></div> Sky
                    </button>
                    <button 
                      onClick={() => { setColorTheme('emerald'); setIsThemeMenuOpen(false); }}
                      className={`w-full text-left px-4 py-2 text-sm flex items-center gap-2 hover:bg-bg-surface ${colorTheme === 'emerald' ? 'text-emerald-500 font-bold' : 'text-text-base'}`}
                    >
                      <div className="w-3 h-3 rounded-full bg-emerald-500"></div> Emerald
                    </button>
                    <button 
                      onClick={() => { setColorTheme('violet'); setIsThemeMenuOpen(false); }}
                      className={`w-full text-left px-4 py-2 text-sm flex items-center gap-2 hover:bg-bg-surface ${colorTheme === 'violet' ? 'text-violet-500 font-bold' : 'text-text-base'}`}
                    >
                      <div className="w-3 h-3 rounded-full bg-violet-500"></div> Violet
                    </button>
                  </div>
                )}
              </div>
            </div>

            <motion.a
              href="#contact"
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.3, delay: 0.6 }}
              className="px-5 py-2.5 rounded-full bg-primary-500 hover:bg-primary-400 text-white font-medium transition-all shadow-[0_0_15px_rgba(var(--primary-500),0.5)] hover:shadow-[0_0_25px_rgba(var(--primary-500),0.7)]"
            >
              Get a Quote
            </motion.a>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center gap-4">
            <button 
              onClick={toggleTheme}
              className="p-2 text-text-muted"
            >
              {theme === 'dark' ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
            </button>
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="text-text-muted hover:text-text-base"
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Nav */}
      {isMobileMenuOpen && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          exit={{ opacity: 0, height: 0 }}
          className="md:hidden glass border-t border-border mt-3"
        >
          <div className="px-4 pt-2 pb-4 space-y-1">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setIsMobileMenuOpen(false)}
                className="block px-3 py-2 rounded-md text-base font-medium text-text-muted hover:text-text-base hover:bg-bg-surface"
              >
                {link.name}
              </a>
            ))}
            <div className="pt-4 pb-2 border-t border-border flex justify-around">
              <button 
                onClick={() => { setColorTheme('sky'); setIsMobileMenuOpen(false); }}
                className={`w-8 h-8 rounded-full bg-blue-500 border-2 ${colorTheme === 'sky' ? 'border-white' : 'border-transparent'}`}
              />
              <button 
                onClick={() => { setColorTheme('emerald'); setIsMobileMenuOpen(false); }}
                className={`w-8 h-8 rounded-full bg-emerald-500 border-2 ${colorTheme === 'emerald' ? 'border-white' : 'border-transparent'}`}
              />
              <button 
                onClick={() => { setColorTheme('violet'); setIsMobileMenuOpen(false); }}
                className={`w-8 h-8 rounded-full bg-violet-500 border-2 ${colorTheme === 'violet' ? 'border-white' : 'border-transparent'}`}
              />
            </div>
          </div>
        </motion.div>
      )}
    </nav>
  );
}
