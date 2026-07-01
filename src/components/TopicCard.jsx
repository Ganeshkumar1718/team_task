import { Link } from 'react-router-dom';
import { ArrowRight, Clock, ChartBar } from 'phosphor-react';

const TopicCard = ({ topic }) => {
  return (
    <div className="glass-card rounded-2xl p-6 flex flex-col h-full relative group overflow-hidden">
      {/* Decorative gradient blob */}
      <div className="absolute -right-10 -top-10 w-32 h-32 bg-primary/10 rounded-full blur-2xl group-hover:bg-primary/20 transition-all duration-500"></div>
      
      <div className="flex justify-between items-start mb-4 z-10">
        <div className="w-12 h-12 rounded-xl bg-dark-700 flex items-center justify-center text-primary font-bold text-xl shadow-inner shadow-dark-900 border border-dark-600">
          {topic.id}
        </div>
        <div className="flex flex-col gap-2 items-end">
          <span className={`text-xs font-bold px-3 py-1 rounded-full ${
            topic.difficulty === 'Beginner' ? 'bg-green-500/20 text-green-400 border border-green-500/30' :
            topic.difficulty === 'Intermediate' ? 'bg-yellow-500/20 text-yellow-400 border border-yellow-500/30' :
            'bg-red-500/20 text-red-400 border border-red-500/30'
          }`}>
            {topic.difficulty}
          </span>
          <span className="flex items-center gap-1 text-xs text-gray-400 font-medium">
            <Clock size={14} /> {topic.readingTime}
          </span>
        </div>
      </div>

      <div className="z-10 flex-grow">
        <h3 className="text-xl font-bold text-white mb-2 group-hover:text-primary transition-colors">{topic.title}</h3>
        <p className="text-gray-400 text-sm line-clamp-3 mb-6">{topic.description}</p>
      </div>

      <div className="z-10 mt-auto pt-4 border-t border-dark-700/50">
        <Link 
          to={`/topics/${topic.id}`}
          className="flex items-center justify-between text-sm font-semibold text-white group-hover:text-primary transition-colors"
        >
          <span>Learn Topic</span>
          <ArrowRight size={16} className="transform group-hover:translate-x-1 transition-transform" />
        </Link>
      </div>
    </div>
  );
};

export default TopicCard;
