import SectionTitle from '../components/SectionTitle';
import { Target, Rocket, Users, Code, DeviceMobile, Lightning } from 'phosphor-react';

const About = () => {
  return (
    <div className="min-h-screen bg-dark-900 pt-24 pb-20 relative">
      <div className="absolute top-1/4 left-0 w-96 h-96 bg-primary/5 rounded-full blur-[100px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <div className="text-center mb-20">
          <SectionTitle 
            title="About JSLearn" 
            subtitle="We are on a mission to make JavaScript education accessible, engaging, and highly effective for developers worldwide."
            centered={true}
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center mb-24">
          <div>
            <h3 className="text-3xl font-bold text-white mb-6">Our Mission</h3>
            <p className="text-gray-400 text-lg leading-relaxed mb-6">
              JavaScript is the language of the web, but mastering it can be challenging. Our platform is designed to break down complex concepts into bite-sized, easy-to-understand visual lessons.
            </p>
            <p className="text-gray-400 text-lg leading-relaxed">
              Whether you are just starting your coding journey or looking to prepare for technical interviews, JSLearn provides the structure and resources you need to succeed.
            </p>
          </div>
          <div className="glass p-8 rounded-2xl border-l-4 border-l-primary relative overflow-hidden">
            <div className="absolute -right-10 -bottom-10 text-primary/10">
              <Target size={200} weight="fill" />
            </div>
            <div className="relative z-10">
              <h4 className="text-2xl font-bold text-white mb-4">Vision 2026</h4>
              <ul className="space-y-4">
                <li className="flex items-center gap-3 text-gray-300">
                  <span className="w-6 h-6 rounded-full bg-primary/20 text-primary flex items-center justify-center font-bold text-sm">1</span>
                  Reach 1 million active learners
                </li>
                <li className="flex items-center gap-3 text-gray-300">
                  <span className="w-6 h-6 rounded-full bg-primary/20 text-primary flex items-center justify-center font-bold text-sm">2</span>
                  Add interactive coding environments
                </li>
                <li className="flex items-center gap-3 text-gray-300">
                  <span className="w-6 h-6 rounded-full bg-primary/20 text-primary flex items-center justify-center font-bold text-sm">3</span>
                  Partner with top tech companies for hiring
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mb-24">
          <SectionTitle title="Platform Features" centered={true} />
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12">
            <div className="glass-card p-8 rounded-2xl text-center">
              <div className="w-16 h-16 bg-blue-500/10 rounded-2xl flex items-center justify-center text-blue-400 mx-auto mb-6">
                <Code size={32} weight="bold" />
              </div>
              <h3 className="text-xl font-bold text-white mb-3">Modern Syntax</h3>
              <p className="text-gray-400">Learn ES6+ features and current industry best practices.</p>
            </div>
            <div className="glass-card p-8 rounded-2xl text-center">
              <div className="w-16 h-16 bg-green-500/10 rounded-2xl flex items-center justify-center text-green-400 mx-auto mb-6">
                <DeviceMobile size={32} weight="bold" />
              </div>
              <h3 className="text-xl font-bold text-white mb-3">Learn Anywhere</h3>
              <p className="text-gray-400">Fully responsive platform that works perfectly on desktop and mobile.</p>
            </div>
            <div className="glass-card p-8 rounded-2xl text-center">
              <div className="w-16 h-16 bg-yellow-500/10 rounded-2xl flex items-center justify-center text-primary mx-auto mb-6">
                <Lightning size={32} weight="bold" />
              </div>
              <h3 className="text-xl font-bold text-white mb-3">Fast Progression</h3>
              <p className="text-gray-400">Structured learning paths designed to accelerate your growth.</p>
            </div>
          </div>
        </div>

        <div className="glass rounded-3xl p-12 text-center bg-gradient-to-b from-dark-800 to-dark-900 border border-dark-700">
          <h2 className="text-3xl font-bold text-white mb-6">Ready to start learning?</h2>
          <p className="text-xl text-gray-400 mb-8 max-w-2xl mx-auto">
            Join thousands of developers who are mastering JavaScript and advancing their careers.
          </p>
          <a href="/register" className="inline-block bg-primary text-dark-900 px-8 py-4 rounded-xl font-bold text-lg hover:bg-yellow-400 transition-all shadow-[0_0_20px_rgba(247,223,30,0.3)]">
            Create Free Account
          </a>
        </div>

      </div>
    </div>
  );
};

export default About;
