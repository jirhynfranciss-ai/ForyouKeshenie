import { useState, useEffect } from 'react';

const Home = () => {
  const [quote, setQuote] = useState('');
  const [currentTime, setCurrentTime] = useState(new Date());

  const quotes = [
    "A real friend is one who walks in when the rest of the world walks out.",
    "Friendship is born at that moment when one person says to another, 'What! You too? I thought I was the only one.'",
    "There is nothing on this earth more to be prized than true friendship.",
    "A friend is someone who knows all about you and still loves you.",
    "In the cookie of life, friends are the chocolate chips.",
    "True friends are never apart, maybe in distance but never in heart.",
    "Friendship is the golden thread that ties the heart of all the world.",
    "A sweet friendship refreshes the soul.",
  ];

  useEffect(() => {
    // Set random quote on component mount
    setQuote(quotes[Math.floor(Math.random() * quotes.length)]);
  }, []);

  useEffect(() => {
    // Update clock every second
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);
    
    return () => clearInterval(timer);
  }, []);

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString('en-US', { 
      hour: '2-digit', 
      minute: '2-digit',
      second: '2-digit',
      hour12: true 
    });
  };

  const formatDate = (date: Date) => {
    return date.toLocaleDateString('en-US', { 
      weekday: 'long',
      year: 'numeric', 
      month: 'long', 
      day: 'numeric' 
    });
  };

  return (
    <div className="min-h-screen pt-20 pb-16 px-4">
      <div className="max-w-6xl mx-auto">
        {/* Hero Section */}
        <div className="text-center mb-16 animate-fade-in">
          <h1 className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-pink-500 via-rose-500 to-purple-500 bg-clip-text text-transparent">
            For Keshenie Marie Llanos
          </h1>
          <p className="text-xl md:text-2xl text-pink-600 mb-8 font-light">
            A Celebration of Friendship and Cherished Memories
          </p>
          
          {/* Glassmorphism Card with Welcome Message */}
          <div className="backdrop-blur-lg bg-white/40 border border-white/20 rounded-3xl p-8 md:p-12 shadow-2xl max-w-3xl mx-auto mb-12">
            <p className="text-lg md:text-xl text-gray-700 leading-relaxed mb-6">
              This website is a heartfelt tribute to you, Keshenie. Every page, every word, every moment captured here 
              is a testament to the wonderful person you are and the meaningful friendship we share. From the day we 
              connected on Instagram to this very moment, you've brought joy, inspiration, and positivity into my life.
            </p>
            <p className="text-md text-pink-600 italic">
              Welcome to our digital story 💝
            </p>
          </div>

          {/* Inspirational Quote */}
          <div className="backdrop-blur-lg bg-gradient-to-r from-pink-100/50 to-purple-100/50 border border-white/30 rounded-2xl p-6 md:p-8 max-w-2xl mx-auto mb-12 shadow-xl">
            <p className="text-lg md:text-xl text-gray-700 italic font-serif">
              "{quote}"
            </p>
          </div>
        </div>

        {/* Live Clock */}
        <div className="mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-8 bg-gradient-to-r from-pink-500 to-purple-500 bg-clip-text text-transparent">
            Right Now ⏰
          </h2>
          <div className="backdrop-blur-lg bg-white/40 border border-white/20 rounded-3xl p-8 md:p-12 shadow-2xl max-w-2xl mx-auto text-center">
            <div className="text-4xl md:text-6xl font-bold bg-gradient-to-r from-pink-500 to-purple-500 bg-clip-text text-transparent mb-4">
              {formatTime(currentTime)}
            </div>
            <div className="text-lg md:text-xl text-pink-600 font-medium">
              {formatDate(currentTime)}
            </div>
          </div>
          <p className="text-center mt-6 text-pink-500 font-light">
            Every moment is an opportunity to appreciate the people who matter ✨
          </p>
        </div>

        {/* Appreciation Message */}
        <div className="backdrop-blur-lg bg-gradient-to-br from-rose-100/50 via-pink-100/50 to-purple-100/50 border border-white/30 rounded-3xl p-8 md:p-12 shadow-2xl max-w-4xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-6 bg-gradient-to-r from-pink-500 to-purple-500 bg-clip-text text-transparent">
            A Message From the Heart 💝
          </h2>
          <div className="space-y-4 text-gray-700 text-center">
            <p className="text-lg leading-relaxed">
              Keshenie, you came into my life like a ray of sunshine. What started as a simple conversation on 
              Instagram has grown into a friendship that I truly treasure. You've shown me kindness, understanding, 
              and genuine care that means more than words can express.
            </p>
            <p className="text-lg leading-relaxed">
              Your positive spirit, your encouraging words, and your authentic personality make you incredibly special. 
              You have a way of making people feel valued and appreciated, and I'm grateful to be one of those people.
            </p>
            <p className="text-lg leading-relaxed">
              This website is my way of saying thank you – for being you, for the memories we've created, and for the 
              friendship we share. I hope it brings a smile to your face and reminds you of how much you're appreciated.
            </p>
            <p className="text-xl font-medium text-pink-600 mt-8">
              Thank you for being such an amazing friend 💕
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;
