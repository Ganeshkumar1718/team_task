import { useParams, Link, Navigate } from 'react-router-dom';
import { CaretLeft, CaretRight, Clock, ChartBar, CheckCircle } from 'phosphor-react';
import CodeBlock from '../components/CodeBlock';
import { topics } from '../data/topics';
import { useEffect, useState } from 'react';
import { useAuth } from '../hooks/useAuth';

const TopicDetails = () => {
  const { id } = useParams();
  const { user } = useAuth();
  const [isCompleted, setIsCompleted] = useState(false);
  
  const topicId = parseInt(id);
  const topic = topics.find(t => t.id === topicId);
  const nextTopic = topics.find(t => t.id === topicId + 1);
  const prevTopic = topics.find(t => t.id === topicId - 1);

  useEffect(() => {
    // Check if topic is completed in local storage
    if (user) {
      const completedStr = localStorage.getItem(`completed_${user.email}`) || '[]';
      try {
        const completed = JSON.parse(completedStr);
        if (completed.includes(topicId)) {
          setIsCompleted(true);
        } else {
          setIsCompleted(false);
        }
      } catch (e) {
        console.error(e);
      }
    }
  }, [id, user, topicId]);

  const handleMarkComplete = () => {
    if (!user) return;
    const completedStr = localStorage.getItem(`completed_${user.email}`) || '[]';
    let completed = [];
    try {
      completed = JSON.parse(completedStr);
    } catch (e) {
      console.error(e);
    }

    if (!completed.includes(topicId)) {
      completed.push(topicId);
      localStorage.setItem(`completed_${user.email}`, JSON.stringify(completed));
      setIsCompleted(true);
    }
  };

  if (!topic) {
    return <Navigate to="/404" replace />;
  }

  return (
    <div className="min-h-screen bg-dark-900 pb-20 relative">
      {/* Hero Section */}
      <div className="bg-dark-800 border-b border-dark-700 pt-24 pb-12 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-primary/10 rounded-full blur-[100px] pointer-events-none"></div>
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          
          <Link to="/topics" className="inline-flex items-center gap-2 text-gray-400 hover:text-white transition-colors mb-8 text-sm font-medium">
            <CaretLeft size={16} /> Back to Topics
          </Link>
          
          <div className="flex flex-wrap items-center gap-4 mb-6">
            <span className={`text-sm font-bold px-4 py-1.5 rounded-full ${
              topic.difficulty === 'Beginner' ? 'bg-green-500/20 text-green-400 border border-green-500/30' :
              topic.difficulty === 'Intermediate' ? 'bg-yellow-500/20 text-yellow-400 border border-yellow-500/30' :
              'bg-red-500/20 text-red-400 border border-red-500/30'
            }`}>
              <ChartBar size={16} className="inline mr-2 -mt-0.5" />
              {topic.difficulty}
            </span>
            <span className="flex items-center gap-2 text-sm text-gray-300 bg-dark-900/50 px-4 py-1.5 rounded-full border border-dark-600">
              <Clock size={16} className="text-primary" /> {topic.readingTime} read
            </span>
          </div>
          
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
            {topic.id}. {topic.title}
          </h1>
          <p className="text-xl text-gray-400 leading-relaxed">
            {topic.description}
          </p>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          
          {/* Main Content */}
          <div className="lg:col-span-3 space-y-12">
            
            <section>
              <h2 className="text-2xl font-bold text-white mb-4 flex items-center gap-3">
                <span className="w-8 h-8 rounded bg-primary/20 text-primary flex items-center justify-center text-sm">01</span>
                Definition
              </h2>
              <p className="text-gray-300 leading-relaxed text-lg bg-dark-800/50 p-6 rounded-xl border border-dark-700/50">
                {topic.definition}
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-white mb-4 flex items-center gap-3">
                <span className="w-8 h-8 rounded bg-primary/20 text-primary flex items-center justify-center text-sm">02</span>
                Syntax
              </h2>
              <CodeBlock code={topic.syntax} />
            </section>

            <section>
              <h2 className="text-2xl font-bold text-white mb-4 flex items-center gap-3">
                <span className="w-8 h-8 rounded bg-primary/20 text-primary flex items-center justify-center text-sm">03</span>
                Example
              </h2>
              <CodeBlock code={topic.example} />
              <div className="bg-dark-900 border border-dark-700 rounded-xl p-4 mt-4">
                <div className="text-xs text-gray-500 mb-2 uppercase font-bold tracking-wider">Output</div>
                <div className="font-mono text-gray-300">{topic.output}</div>
              </div>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-white mb-4 flex items-center gap-3">
                <span className="w-8 h-8 rounded bg-primary/20 text-primary flex items-center justify-center text-sm">04</span>
                Real World Analogy
              </h2>
              <div className="glass p-6 rounded-xl border-l-4 border-l-primary">
                <p className="text-gray-300 leading-relaxed italic">
                  "{topic.realWorldExample}"
                </p>
              </div>
            </section>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <section>
                <h3 className="text-xl font-bold text-white mb-4 text-green-400">Advantages</h3>
                <ul className="space-y-3">
                  {topic.advantages.map((adv, idx) => (
                    <li key={idx} className="flex gap-3 text-gray-300">
                      <CheckCircle size={20} className="text-green-400 shrink-0 mt-0.5" weight="fill" />
                      <span className="leading-relaxed">{adv}</span>
                    </li>
                  ))}
                </ul>
              </section>
              
              <section>
                <h3 className="text-xl font-bold text-white mb-4 text-red-400">Disadvantages / Gotchas</h3>
                <ul className="space-y-3">
                  {topic.disadvantages.map((dis, idx) => (
                    <li key={idx} className="flex gap-3 text-gray-300">
                      <span className="w-5 h-5 rounded-full bg-red-500/20 text-red-400 flex items-center justify-center shrink-0 mt-0.5 text-xs font-bold">!</span>
                      <span className="leading-relaxed">{dis}</span>
                    </li>
                  ))}
                </ul>
              </section>
            </div>

            <section>
              <h2 className="text-2xl font-bold text-white mb-4 flex items-center gap-3">
                <span className="w-8 h-8 rounded bg-primary/20 text-primary flex items-center justify-center text-sm">05</span>
                Interview Questions
              </h2>
              <div className="space-y-4">
                {topic.interviewQuestions.map((iq, idx) => (
                  <div key={idx} className="bg-dark-800 rounded-xl border border-dark-700 overflow-hidden">
                    <div className="bg-dark-700/50 px-6 py-4 border-b border-dark-700">
                      <h4 className="font-bold text-white flex gap-3">
                        <span className="text-primary">Q:</span> {iq.q}
                      </h4>
                    </div>
                    <div className="px-6 py-4">
                      <p className="text-gray-300 flex gap-3">
                        <span className="text-gray-500 font-bold">A:</span> {iq.a}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </section>
            
            <div className="pt-8 border-t border-dark-700 flex flex-col sm:flex-row justify-between items-center gap-4">
              <button 
                onClick={handleMarkComplete}
                disabled={isCompleted}
                className={`w-full sm:w-auto px-8 py-3 rounded-xl font-bold transition-all flex items-center justify-center gap-2 ${
                  isCompleted 
                    ? 'bg-green-500/20 text-green-400 border border-green-500/30 cursor-default'
                    : 'bg-primary text-dark-900 hover:bg-yellow-400 shadow-[0_0_15px_rgba(247,223,30,0.3)]'
                }`}
              >
                {isCompleted ? (
                  <><CheckCircle size={20} weight="fill" /> Completed</>
                ) : (
                  'Mark as Completed'
                )}
              </button>
            </div>

            {/* Navigation Between Topics */}
            <div className="grid grid-cols-2 gap-4 pt-12">
              {prevTopic ? (
                <Link to={`/topics/${prevTopic.id}`} className="glass-card p-4 rounded-xl flex items-center gap-4 group">
                  <div className="w-10 h-10 rounded-full bg-dark-700 flex items-center justify-center text-gray-400 group-hover:text-primary group-hover:bg-primary/10 transition-colors shrink-0">
                    <CaretLeft size={20} weight="bold" />
                  </div>
                  <div>
                    <div className="text-xs text-gray-500 uppercase font-bold tracking-wider mb-1">Previous</div>
                    <div className="text-sm font-bold text-white line-clamp-1">{prevTopic.title}</div>
                  </div>
                </Link>
              ) : <div></div>}

              {nextTopic ? (
                <Link to={`/topics/${nextTopic.id}`} className="glass-card p-4 rounded-xl flex items-center justify-end gap-4 group text-right">
                  <div>
                    <div className="text-xs text-gray-500 uppercase font-bold tracking-wider mb-1">Next</div>
                    <div className="text-sm font-bold text-white line-clamp-1">{nextTopic.title}</div>
                  </div>
                  <div className="w-10 h-10 rounded-full bg-dark-700 flex items-center justify-center text-gray-400 group-hover:text-primary group-hover:bg-primary/10 transition-colors shrink-0">
                    <CaretRight size={20} weight="bold" />
                  </div>
                </Link>
              ) : <div></div>}
            </div>

          </div>
          
          {/* Sidebar */}
          <div className="lg:col-span-1">
            <div className="sticky top-24 space-y-6">
              <div className="glass rounded-xl p-6">
                <h3 className="font-bold text-white mb-4 uppercase text-sm tracking-wider">Best Practices</h3>
                <ul className="space-y-3">
                  {topic.bestPractices.map((bp, idx) => (
                    <li key={idx} className="flex gap-2 text-sm text-gray-400">
                      <span className="text-primary mt-1">•</span>
                      <span>{bp}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="glass rounded-xl p-6">
                <h3 className="font-bold text-white mb-4 uppercase text-sm tracking-wider">References</h3>
                <ul className="space-y-3">
                  {topic.references.map((ref, idx) => (
                    <li key={idx}>
                      <a href={ref} target="_blank" rel="noreferrer" className="text-sm text-blue-400 hover:text-blue-300 hover:underline break-all">
                        {new URL(ref).hostname}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default TopicDetails;
