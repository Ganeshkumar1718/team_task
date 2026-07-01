import { useState } from 'react';
import SectionTitle from '../components/SectionTitle';
import { MapPin, EnvelopeSimple, Phone, PaperPlaneRight } from 'phosphor-react';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [status, setStatus] = useState(null);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) {
      setStatus({ type: 'error', message: 'Please fill in all required fields.' });
      return;
    }

    // Save message to local storage
    const messages = JSON.parse(localStorage.getItem('contactMessages') || '[]');
    messages.push({
      ...formData,
      date: new Date().toISOString()
    });
    localStorage.setItem('contactMessages', JSON.stringify(messages));

    setStatus({ type: 'success', message: 'Your message has been sent successfully!' });
    setFormData({ name: '', email: '', subject: '', message: '' });
    
    setTimeout(() => setStatus(null), 5000);
  };

  return (
    <div className="min-h-screen bg-dark-900 pt-24 pb-20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <SectionTitle 
          title="Get in Touch" 
          subtitle="Have a question, feedback, or need help? We'd love to hear from you."
          centered={true}
        />

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 mt-16">
          
          {/* Contact Info */}
          <div className="lg:col-span-1 space-y-8">
            <div className="glass p-6 rounded-2xl flex items-start gap-4">
              <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center text-primary shrink-0">
                <EnvelopeSimple size={24} weight="fill" />
              </div>
              <div>
                <h4 className="text-white font-bold mb-1">Email Us</h4>
                <p className="text-gray-400 text-sm mb-2">Our friendly team is here to help.</p>
                <a href="mailto:hello@jslearn.dev" className="text-primary font-medium hover:underline">hello@jslearn.dev</a>
              </div>
            </div>

            <div className="glass p-6 rounded-2xl flex items-start gap-4">
              <div className="w-12 h-12 bg-blue-500/10 rounded-xl flex items-center justify-center text-blue-400 shrink-0">
                <MapPin size={24} weight="fill" />
              </div>
              <div>
                <h4 className="text-white font-bold mb-1">Office</h4>
                <p className="text-gray-400 text-sm mb-2">Come say hello at our headquarters.</p>
                <p className="text-gray-300 font-medium">100 Developer Way,<br/>San Francisco, CA 94107</p>
              </div>
            </div>

            <div className="glass p-6 rounded-2xl flex items-start gap-4">
              <div className="w-12 h-12 bg-green-500/10 rounded-xl flex items-center justify-center text-green-400 shrink-0">
                <Phone size={24} weight="fill" />
              </div>
              <div>
                <h4 className="text-white font-bold mb-1">Phone</h4>
                <p className="text-gray-400 text-sm mb-2">Mon-Fri from 8am to 5pm.</p>
                <p className="text-gray-300 font-medium">+1 (555) 000-0000</p>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-2">
            <div className="glass rounded-2xl p-8 md:p-10">
              <h3 className="text-2xl font-bold text-white mb-6">Send us a message</h3>
              
              {status && (
                <div className={`p-4 rounded-xl mb-6 text-sm font-medium ${
                  status.type === 'success' ? 'bg-green-500/10 text-green-400 border border-green-500/30' : 'bg-red-500/10 text-red-400 border border-red-500/30'
                }`}>
                  {status.message}
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">Your Name *</label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      className="w-full bg-dark-800 border border-dark-600 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-colors"
                      placeholder="Jane Doe"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">Email Address *</label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      className="w-full bg-dark-800 border border-dark-600 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-colors"
                      placeholder="jane@example.com"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">Subject</label>
                  <input
                    type="text"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    className="w-full bg-dark-800 border border-dark-600 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-colors"
                    placeholder="How can we help?"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">Message *</label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    rows="5"
                    className="w-full bg-dark-800 border border-dark-600 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-colors resize-none"
                    placeholder="Write your message here..."
                  ></textarea>
                </div>

                <button
                  type="submit"
                  className="bg-primary text-dark-900 px-8 py-4 rounded-xl font-bold hover:bg-yellow-400 transition-colors flex items-center gap-2 shadow-[0_0_15px_rgba(247,223,30,0.2)]"
                >
                  Send Message <PaperPlaneRight size={20} weight="fill" />
                </button>
              </form>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default Contact;
