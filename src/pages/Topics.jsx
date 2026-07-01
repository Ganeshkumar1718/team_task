import { useState } from 'react';
import { MagnifyingGlass } from 'phosphor-react';
import SectionTitle from '../components/SectionTitle';
import TopicCard from '../components/TopicCard';
import { topics } from '../data/topics';

const Topics = () => {
  const [searchQuery, setSearchQuery] = useState('');

  const filteredTopics = topics.filter(topic => 
    topic.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    topic.description.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-dark-900 pt-24 pb-20 relative">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-3/4 h-64 bg-primary/5 rounded-full blur-[100px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16">
          <SectionTitle 
            title="Explore JavaScript Topics" 
            subtitle="From basic concepts to advanced patterns, find everything you need to master JavaScript."
            centered={true}
          />
          
          <div className="max-w-xl mx-auto mt-8 relative">
            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-gray-500">
              <MagnifyingGlass size={24} />
            </div>
            <input
              type="text"
              placeholder="Search topics..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-12 pr-4 py-4 bg-dark-800 border border-dark-600 rounded-2xl text-white placeholder-gray-500 focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/50 transition-all text-lg shadow-xl"
            />
          </div>
        </div>

        {filteredTopics.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredTopics.map((topic) => (
              <TopicCard key={topic.id} topic={topic} />
            ))}
          </div>
        ) : (
          <div className="text-center py-20 glass rounded-2xl max-w-2xl mx-auto">
            <div className="w-16 h-16 bg-dark-800 rounded-full flex items-center justify-center mx-auto mb-4 text-gray-500">
              <MagnifyingGlass size={32} />
            </div>
            <h3 className="text-xl font-bold text-white mb-2">No topics found</h3>
            <p className="text-gray-400">We couldn't find any topics matching "{searchQuery}". Try a different keyword.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Topics;
