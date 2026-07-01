import { Link } from 'react-router-dom';
import { PlayCircle, ArrowRight, BookOpen, Code, Browser } from 'phosphor-react';
import FeatureCard from './FeatureCard';

const HeroBanner = () => {
  return (
    <div className="relative overflow-hidden pt-20 pb-16 lg:pt-32 lg:pb-24">
      {/* Background Elements */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/20 rounded-full blur-[120px] pointer-events-none"></div>
      <div className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] bg-blue-500/10 rounded-full blur-[150px] pointer-events-none"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-8 items-center">
          
          {/* Left Column - Content */}
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-dark-800 border border-dark-700 mb-6">
              <span className="w-2 h-2 rounded-full bg-primary animate-pulse"></span>
              <span className="text-xs font-medium text-gray-300 tracking-wide uppercase">New Course Available</span>
            </div>
            
            <h1 className="text-5xl lg:text-7xl font-bold text-white leading-tight mb-6 tracking-tight">
              Master <span className="text-gradient">JavaScript</span>
              <br />
              The Language of the Web
            </h1>
            
            <p className="text-lg text-gray-400 mb-8 max-w-xl leading-relaxed">
              Learn JavaScript from Beginner to Advanced through interactive lessons, real-world examples, coding challenges, projects, and interview preparation.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 mb-16">
              <Link to="/register" className="inline-flex items-center justify-center gap-2 bg-primary text-dark-900 px-8 py-4 rounded-xl font-bold text-lg hover:bg-yellow-400 transition-all shadow-[0_0_20px_rgba(247,223,30,0.3)] hover:shadow-[0_0_30px_rgba(247,223,30,0.5)] hover:-translate-y-1">
                Start Learning <PlayCircle size={24} weight="fill" />
              </Link>
              <Link to="/topics" className="inline-flex items-center justify-center gap-2 bg-dark-800 text-white px-8 py-4 rounded-xl font-bold text-lg border border-dark-600 hover:bg-dark-700 transition-all hover:-translate-y-1">
                Explore Topics <ArrowRight size={20} />
              </Link>
            </div>

            {/* Feature Cards Below Buttons */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="glass-card p-4 rounded-xl flex flex-col items-center text-center">
                <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary mb-3">
                  <PlayCircle size={20} weight="fill" />
                </div>
                <h4 className="font-bold text-white text-sm mb-1">Fast Learning</h4>
                <p className="text-xs text-gray-400">Bite-sized visual lessons</p>
              </div>
              <div className="glass-card p-4 rounded-xl flex flex-col items-center text-center">
                <div className="w-10 h-10 rounded-full bg-blue-500/10 flex items-center justify-center text-blue-400 mb-3">
                  <BookOpen size={20} weight="fill" />
                </div>
                <h4 className="font-bold text-white text-sm mb-1">Zero to Mastery</h4>
                <p className="text-xs text-gray-400">Beginner to advanced</p>
              </div>
              <div className="glass-card p-4 rounded-xl flex flex-col items-center text-center">
                <div className="w-10 h-10 rounded-full bg-green-500/10 flex items-center justify-center text-green-400 mb-3">
                  <Code size={20} weight="fill" />
                </div>
                <h4 className="font-bold text-white text-sm mb-1">Dev Friendly</h4>
                <p className="text-xs text-gray-400">Modern ES6+ syntax</p>
              </div>
            </div>
          </div>

          {/* Right Column - Illustration */}
          <div className="relative lg:h-[600px] flex items-center justify-center">
            {/* Abstract Background Shapes */}
            <div className="absolute inset-0 border border-dark-700/30 rounded-full animate-pulse-slow"></div>
            <div className="absolute inset-4 border border-dark-700/20 rounded-full animate-pulse-slow" style={{ animationDelay: '1s' }}></div>
            
            {/* Floating Code Editor */}
            <div className="relative z-10 w-full max-w-md glass rounded-2xl overflow-hidden shadow-2xl animate-float">
              {/* Mac Window Header */}
              <div className="bg-dark-900/80 px-4 py-3 flex items-center gap-2 border-b border-dark-700">
                <div className="w-3 h-3 rounded-full bg-red-500"></div>
                <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                <div className="w-3 h-3 rounded-full bg-green-500"></div>
                <div className="ml-4 text-xs font-mono text-gray-400">main.js</div>
              </div>
              
              {/* Editor Content */}
              <div className="p-6 bg-[#0d1117]/90 font-mono text-sm leading-relaxed overflow-hidden relative">
                <div className="text-gray-500 mb-2">1 &nbsp;<span className="text-pink-400">const</span> <span className="text-blue-400">greet</span> <span className="text-pink-400">=</span> (<span className="text-orange-300">name</span>) <span className="text-pink-400">{'=>'}</span> {'{'}</div>
                <div className="text-gray-500 mb-2">2 &nbsp;&nbsp;&nbsp;<span className="text-pink-400">return</span> <span className="text-green-300">`Hello \${<span className="text-white">name</span>}`</span>;</div>
                <div className="text-gray-500 mb-2">3 &nbsp;{'}'};</div>
                <div className="text-gray-500 mb-2">4 </div>
                <div className="text-gray-500">5 &nbsp;<span className="text-white">console</span>.<span className="text-blue-400">log</span>(<span className="text-blue-400">greet</span>(<span className="text-green-300">"Developer"</span>));</div>
                
                {/* Simulated Cursor */}
                <div className="w-2 h-4 bg-primary inline-block ml-1 animate-pulse align-middle"></div>
              </div>
            </div>

            {/* Floating Badges */}
            <div className="absolute top-10 right-0 lg:-right-10 bg-dark-800 border border-dark-700 p-4 rounded-2xl shadow-xl flex items-center gap-3 animate-float" style={{ animationDelay: '1.5s' }}>
              <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center font-bold text-dark-900 text-xl">JS</div>
              <div>
                <div className="text-sm font-bold text-white">JavaScript</div>
                <div className="text-xs text-gray-400">ES2024</div>
              </div>
            </div>
            
            <div className="absolute bottom-20 -left-4 lg:-left-12 bg-dark-800 border border-dark-700 p-4 rounded-2xl shadow-xl flex items-center gap-3 animate-float" style={{ animationDelay: '0.5s' }}>
              <div className="w-10 h-10 bg-blue-500/20 rounded-lg flex items-center justify-center text-blue-400">
                <Browser size={24} />
              </div>
              <div>
                <div className="text-sm font-bold text-white">DOM</div>
                <div className="text-xs text-gray-400">Manipulation</div>
              </div>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
};

export default HeroBanner;
