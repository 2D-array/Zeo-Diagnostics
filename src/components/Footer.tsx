import { Activity } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-bg-base border-t border-border pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-4 gap-12 mb-12">
          <div className="md:col-span-2">
            <div className="flex items-center gap-2 mb-6">
              <Activity className="w-8 h-8 text-primary-500" />
              <span className="text-2xl font-bold tracking-tight text-text-base">
                Zeo <span className="text-gradient">Diagnostics</span>
              </span>
            </div>
            <p className="text-text-muted max-w-sm leading-relaxed">
              Elevating healthcare standards in Mumbai and across India with high-precision diagnostic equipment and reliable medical supplies.
            </p>
          </div>
          
          <div>
            <h4 className="text-text-base font-bold mb-6">Quick Links</h4>
            <ul className="space-y-3">
              <li><a href="#home" className="text-text-muted hover:text-primary-500 transition-colors">Home</a></li>
              <li><a href="#about" className="text-text-muted hover:text-primary-500 transition-colors">About Us</a></li>
              <li><a href="#products" className="text-text-muted hover:text-primary-500 transition-colors">Products</a></li>
              <li><a href="#services" className="text-text-muted hover:text-primary-500 transition-colors">Services</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-text-base font-bold mb-6">Legal</h4>
            <ul className="space-y-3">
              <li className="text-text-muted">GST: 27BXYPR6714E1ZT</li>
              <li className="text-text-muted">Proprietorship Firm</li>
              <li><a href="#" className="text-text-muted hover:text-primary-500 transition-colors">Privacy Policy</a></li>
              <li><a href="#" className="text-text-muted hover:text-primary-500 transition-colors">Terms of Service</a></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-border pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-text-muted text-sm">
            © {new Date().getFullYear()} Zeo Diagnostics. All rights reserved.
          </p>
          <p className="text-text-muted text-sm">
            CEO: Shudhakar Tiwari
          </p>
        </div>
      </div>
    </footer>
  );
}
