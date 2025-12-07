import React from 'react';
import { Link } from 'react-router-dom';
import { Github, Mail, Linkedin } from 'lucide-react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative bg-[#0A0A0A] border-t border-[rgba(229,229,229,0.15)] mt-24">
      <div className="max-w-7xl mx-auto px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
          {/* Brand */}
          <div>
            <div className="header-logo mb-4 text-[#00FFD1]">ROBOTICS_LAB</div>
            <p className="text-[rgba(229,229,229,0.7)] text-sm leading-relaxed">
              Exploring the world of robotics through Arduino, ESP32, and Raspberry Pi projects. 
              Building, learning, and sharing knowledge.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="label-text text-[#E5E5E5] mb-4">Quick Links</h3>
            <div className="flex flex-col gap-3">
              <Link 
                to="/projects" 
                className="text-[rgba(229,229,229,0.7)] hover:text-[#00FFD1] transition-colors text-sm"
              >
                Projects
              </Link>
              <Link 
                to="/blog" 
                className="text-[rgba(229,229,229,0.7)] hover:text-[#00FFD1] transition-colors text-sm"
              >
                Blog
              </Link>
              <Link 
                to="/admin" 
                className="text-[rgba(229,229,229,0.7)] hover:text-[#00FFD1] transition-colors text-sm"
              >
                Admin Panel
              </Link>
            </div>
          </div>

          {/* Social Links */}
          <div>
            <h3 className="label-text text-[#E5E5E5] mb-4">Connect</h3>
            <div className="flex gap-4">
              <a
                href="https://github.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 border border-[rgba(229,229,229,0.15)] hover:border-[#00FFD1] flex items-center justify-center transition-all hover:bg-[rgba(0,255,209,0.1)]"
              >
                <Github size={18} className="text-[#E5E5E5] hover:text-[#00FFD1]" />
              </a>
              <a
                href="mailto:robotics@example.com"
                className="w-10 h-10 border border-[rgba(229,229,229,0.15)] hover:border-[#00FFD1] flex items-center justify-center transition-all hover:bg-[rgba(0,255,209,0.1)]"
              >
                <Mail size={18} className="text-[#E5E5E5] hover:text-[#00FFD1]" />
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 border border-[rgba(229,229,229,0.15)] hover:border-[#00FFD1] flex items-center justify-center transition-all hover:bg-[rgba(0,255,209,0.1)]"
              >
                <Linkedin size={18} className="text-[#E5E5E5] hover:text-[#00FFD1]" />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-[rgba(229,229,229,0.15)] flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-[rgba(229,229,229,0.5)] text-sm font-['JetBrains_Mono']">
            © {currentYear} ROBOTICS_LAB. All rights reserved.
          </p>
          <p className="text-[rgba(229,229,229,0.5)] text-sm font-['JetBrains_Mono']">
            Built with React & FastAPI
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;