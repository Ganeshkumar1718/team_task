import { Link } from 'react-router-dom';
import { GithubLogo, TwitterLogo, LinkedinLogo, EnvelopeSimple } from 'phosphor-react';

const Footer = () => {
  return (
    <footer className="bg-dark-900 border-t border-dark-800 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          
          <div className="col-span-1 md:col-span-1">
            <Link to="/home" className="flex items-center gap-2 mb-4 group inline-flex">
              <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center font-bold text-dark-900">
                JS
              </div>
              <span className="font-bold text-xl text-white tracking-tight">Learn</span>
            </Link>
            <p className="text-gray-400 text-sm leading-relaxed">
              Master JavaScript from Beginner to Advanced with interactive lessons, modern design, and a premium learning experience.
            </p>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-4 uppercase text-sm tracking-wider">Quick Links</h3>
            <ul className="space-y-3">
              <li><Link to="/home" className="text-gray-400 hover:text-primary transition-colors text-sm">Home</Link></li>
              <li><Link to="/topics" className="text-gray-400 hover:text-primary transition-colors text-sm">All Topics</Link></li>
              <li><Link to="/dashboard" className="text-gray-400 hover:text-primary transition-colors text-sm">Dashboard</Link></li>
              <li><Link to="/about" className="text-gray-400 hover:text-primary transition-colors text-sm">About Us</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-4 uppercase text-sm tracking-wider">Resources</h3>
            <ul className="space-y-3">
              <li><a href="https://javascript.info/" target="_blank" rel="noreferrer" className="text-gray-400 hover:text-primary transition-colors text-sm">JavaScript.info</a></li>
              <li><a href="https://developer.mozilla.org/en-US/docs/Web/JavaScript" target="_blank" rel="noreferrer" className="text-gray-400 hover:text-primary transition-colors text-sm">MDN Web Docs</a></li>
              <li><a href="https://react.dev/" target="_blank" rel="noreferrer" className="text-gray-400 hover:text-primary transition-colors text-sm">React</a></li>
              <li><a href="https://tailwindcss.com/" target="_blank" rel="noreferrer" className="text-gray-400 hover:text-primary transition-colors text-sm">Tailwind CSS</a></li>
            </ul>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-4 uppercase text-sm tracking-wider">Connect</h3>
            <div className="flex gap-4">
              <a href="https://github.com" target="_blank" rel="noreferrer" className="w-10 h-10 rounded-full bg-dark-800 flex items-center justify-center text-gray-400 hover:bg-primary hover:text-dark-900 transition-all">
                <GithubLogo size={20} />
              </a>
              <a href="https://twitter.com" target="_blank" rel="noreferrer" className="w-10 h-10 rounded-full bg-dark-800 flex items-center justify-center text-gray-400 hover:bg-primary hover:text-dark-900 transition-all">
                <TwitterLogo size={20} />
              </a>
              <a href="https://linkedin.com" target="_blank" rel="noreferrer" className="w-10 h-10 rounded-full bg-dark-800 flex items-center justify-center text-gray-400 hover:bg-primary hover:text-dark-900 transition-all">
                <LinkedinLogo size={20} />
              </a>
              <Link to="/contact" className="w-10 h-10 rounded-full bg-dark-800 flex items-center justify-center text-gray-400 hover:bg-primary hover:text-dark-900 transition-all">
                <EnvelopeSimple size={20} />
              </Link>
            </div>
          </div>
        </div>

        <div className="border-t border-dark-800 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-gray-500 text-sm text-center md:text-left mb-4 md:mb-0">
            &copy; {new Date().getFullYear()} JSLearn Platform. All rights reserved. Built with React & Tailwind.
          </p>
          <div className="flex gap-6 text-sm">
            <Link to="#" className="text-gray-500 hover:text-white transition-colors">Privacy Policy</Link>
            <Link to="#" className="text-gray-500 hover:text-white transition-colors">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
