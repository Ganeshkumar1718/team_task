import { useState } from 'react';
import { MagnifyingGlass } from 'phosphor-react';
import HeroBanner from '../components/HeroBanner';
import SectionTitle from '../components/SectionTitle';
import TopicCard from '../components/TopicCard';
import { topics } from '../data/topics';

const Home = () => {
  const [searchQuery, setSearchQuery] = useState('');

  const filteredTopics = topics.filter(topic => 
    topic.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    topic.description.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-dark-900">
      <HeroBanner />
      
      <section className="py-20 border-t border-dark-800 relative">
        {/* Decorative elements */}
        <div className="absolute right-0 top-40 w-64 h-64 bg-primary/5 rounded-full blur-[80px] pointer-events-none"></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
            <SectionTitle 
              title="Top 25 JavaScript Topics" 
              subtitle="Everything you need to know to master modern JavaScript, from basic variables to the event loop."
            />
            
            <div className="relative w-full md:w-96">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-gray-500">
                <MagnifyingGlass size={20} />
              </div>
              <input
                type="text"
                placeholder="Search topics..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-3 bg-dark-800 border border-dark-600 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all"
              />
            </div>
          </div>

          {filteredTopics.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {filteredTopics.map((topic) => (
                <TopicCard key={topic.id} topic={topic} />
              ))}
            </div>
          ) : (
            <div className="text-center py-20 glass rounded-2xl">
              <div className="w-16 h-16 bg-dark-800 rounded-full flex items-center justify-center mx-auto mb-4 text-gray-500">
                <MagnifyingGlass size={32} />
              </div>
              <h3 className="text-xl font-bold text-white mb-2">No topics found</h3>
              <p className="text-gray-400">Try adjusting your search query.</p>
            </div>
          )}
        </div>
      </section>
    </div>
  );
};

export default Home;
