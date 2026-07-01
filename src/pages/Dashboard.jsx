import { useAuth } from '../hooks/useAuth';
import { topics } from '../data/topics';
import { Link } from 'react-router-dom';
import { CheckCircle, ChartLineUp, BookBookmark, Trophy } from 'phosphor-react';
import { useEffect, useState } from 'react';
import SectionTitle from '../components/SectionTitle';
import TopicCard from '../components/TopicCard';

const Dashboard = () => {
  const { user } = useAuth();
  const [completedTopics, setCompletedTopics] = useState([]);

  useEffect(() => {
    if (user) {
      const completedStr = localStorage.getItem(`completed_${user.email}`) || '[]';
      try {
        const completedIds = JSON.parse(completedStr);
        const completed = topics.filter(t => completedIds.includes(t.id));
        setCompletedTopics(completed);
      } catch (e) {
        console.error(e);
      }
    }
  }, [user]);

  const progressPercentage = Math.round((completedTopics.length / topics.length) * 100);

  return (
    <div className="min-h-screen bg-dark-900 pt-24 pb-20 relative">
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-blue-500/5 rounded-full blur-[150px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <div className="mb-12">
          <h1 className="text-3xl md:text-4xl font-bold text-white mb-2">
            Welcome back, <span className="text-primary">{user?.name}</span> 👋
          </h1>
          <p className="text-gray-400">Track your progress and continue your learning journey.</p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          <div className="glass p-6 rounded-2xl relative overflow-hidden">
            <div className="absolute -right-4 -top-4 text-primary/10">
              <ChartLineUp size={100} weight="fill" />
            </div>
            <div className="relative z-10">
              <div className="w-12 h-12 rounded-xl bg-primary/20 text-primary flex items-center justify-center mb-4">
                <ChartLineUp size={24} weight="bold" />
              </div>
              <div className="text-3xl font-bold text-white mb-1">{progressPercentage}%</div>
              <div className="text-sm text-gray-400 font-medium uppercase tracking-wider">Overall Progress</div>
            </div>
          </div>

          <div className="glass p-6 rounded-2xl relative overflow-hidden">
            <div className="absolute -right-4 -top-4 text-green-500/10">
              <CheckCircle size={100} weight="fill" />
            </div>
            <div className="relative z-10">
              <div className="w-12 h-12 rounded-xl bg-green-500/20 text-green-400 flex items-center justify-center mb-4">
                <CheckCircle size={24} weight="bold" />
              </div>
              <div className="text-3xl font-bold text-white mb-1">{completedTopics.length} <span className="text-lg text-gray-500">/ {topics.length}</span></div>
              <div className="text-sm text-gray-400 font-medium uppercase tracking-wider">Topics Completed</div>
            </div>
          </div>

          <div className="glass p-6 rounded-2xl relative overflow-hidden">
            <div className="absolute -right-4 -top-4 text-blue-500/10">
              <BookBookmark size={100} weight="fill" />
            </div>
            <div className="relative z-10">
              <div className="w-12 h-12 rounded-xl bg-blue-500/20 text-blue-400 flex items-center justify-center mb-4">
                <BookBookmark size={24} weight="bold" />
              </div>
              <div className="text-3xl font-bold text-white mb-1">0</div>
              <div className="text-sm text-gray-400 font-medium uppercase tracking-wider">Bookmarks</div>
            </div>
          </div>

          <div className="glass p-6 rounded-2xl relative overflow-hidden">
            <div className="absolute -right-4 -top-4 text-yellow-500/10">
              <Trophy size={100} weight="fill" />
            </div>
            <div className="relative z-10">
              <div className="w-12 h-12 rounded-xl bg-yellow-500/20 text-yellow-400 flex items-center justify-center mb-4">
                <Trophy size={24} weight="bold" />
              </div>
              <div className="text-3xl font-bold text-white mb-1">Beginner</div>
              <div className="text-sm text-gray-400 font-medium uppercase tracking-wider">Current Rank</div>
            </div>
          </div>
        </div>

        {/* Progress Bar */}
        <div className="glass p-8 rounded-2xl mb-12">
          <div className="flex justify-between items-end mb-4">
            <div>
              <h3 className="text-xl font-bold text-white">Course Completion</h3>
              <p className="text-sm text-gray-400">Keep going! You're making great progress.</p>
            </div>
            <div className="text-2xl font-bold text-primary">{progressPercentage}%</div>
          </div>
          <div className="w-full bg-dark-700 rounded-full h-4 overflow-hidden shadow-inner">
            <div 
              className="bg-gradient-to-r from-primary to-yellow-500 h-4 rounded-full transition-all duration-1000 ease-out relative"
              style={{ width: `${progressPercentage}%` }}
            >
              <div className="absolute top-0 right-0 bottom-0 left-0 bg-[rgba(255,255,255,0.2)]" style={{
                backgroundImage: 'linear-gradient(45deg, rgba(255,255,255,0.15) 25%, transparent 25%, transparent 50%, rgba(255,255,255,0.15) 50%, rgba(255,255,255,0.15) 75%, transparent 75%, transparent)',
                backgroundSize: '1rem 1rem'
              }}></div>
            </div>
          </div>
        </div>

        {/* Completed Topics */}
        <div className="mb-12">
          <SectionTitle title="Completed Topics" />
          
          {completedTopics.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {completedTopics.map(topic => (
                <TopicCard key={topic.id} topic={topic} />
              ))}
            </div>
          ) : (
            <div className="text-center py-16 glass rounded-2xl">
              <div className="w-16 h-16 bg-dark-800 rounded-full flex items-center justify-center mx-auto mb-4 text-gray-500">
                <BookBookmark size={32} />
              </div>
              <h3 className="text-xl font-bold text-white mb-2">No topics completed yet</h3>
              <p className="text-gray-400 mb-6">Start your learning journey by exploring topics.</p>
              <Link to="/topics" className="inline-block bg-primary text-dark-900 px-6 py-3 rounded-lg font-bold hover:bg-yellow-400 transition-colors">
                Explore Topics
              </Link>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
