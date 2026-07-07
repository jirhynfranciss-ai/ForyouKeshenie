import { useState, useEffect } from 'react';

const ReasonsWhy = () => {
  const [visibleCards, setVisibleCards] = useState<number[]>([]);

  const reasons = [
    {
      emoji: '😊',
      title: 'Your Positive Spirit',
      description: 'Your optimism and positive energy are truly infectious and uplifting.',
      color: 'from-pink-400 to-rose-400',
    },
    {
      emoji: '💖',
      title: 'Your Kindness',
      description: 'The genuine kindness you show to others is beautiful and inspiring.',
      color: 'from-rose-400 to-red-400',
    },
    {
      emoji: '✨',
      title: 'Your Authenticity',
      description: 'You\'re genuinely yourself, and that authenticity is refreshing and rare.',
      color: 'from-purple-400 to-pink-400',
    },
    {
      emoji: '🌟',
      title: 'Your Intelligence',
      description: 'You\'re smart, thoughtful, and insightful in ways that never cease to impress me.',
      color: 'from-yellow-400 to-orange-400',
    },
    {
      emoji: '💬',
      title: 'Great Conversations',
      description: 'Talking with you is always enjoyable, whether deep or lighthearted.',
      color: 'from-blue-400 to-purple-400',
    },
    {
      emoji: '🎵',
      title: 'Your Laughter',
      description: 'Your laugh is genuine and contagious, and it brings joy to those around you.',
      color: 'from-pink-500 to-purple-500',
    },
    {
      emoji: '🌸',
      title: 'Your Beauty',
      description: 'You\'re beautiful inside and out, in ways that go far beyond the surface.',
      color: 'from-rose-300 to-pink-400',
    },
    {
      emoji: '💪',
      title: 'Your Strength',
      description: 'The resilience and courage you show in facing life\'s challenges is admirable.',
      color: 'from-indigo-400 to-purple-400',
    },
    {
      emoji: '🎨',
      title: 'Your Creativity',
      description: 'The way you express yourself and see the world is uniquely creative.',
      color: 'from-teal-400 to-cyan-400',
    },
    {
      emoji: '🤗',
      title: 'Your Support',
      description: 'You\'re encouraging and supportive, always believing in people\'s potential.',
      color: 'from-orange-400 to-red-400',
    },
    {
      emoji: '🌈',
      title: 'Your Empathy',
      description: 'You have a gift for understanding and connecting with others emotionally.',
      color: 'from-pink-400 to-purple-400',
    },
    {
      emoji: '🎁',
      title: 'Your Thoughtfulness',
      description: 'You notice the little things and show care in meaningful ways.',
      color: 'from-purple-500 to-pink-500',
    },
    {
      emoji: '🌙',
      title: 'Your Calming Presence',
      description: 'There\'s something peaceful and comforting about your presence.',
      color: 'from-indigo-300 to-blue-400',
    },
    {
      emoji: '💝',
      title: 'Your Heart',
      description: 'You have a genuinely good heart, and it shows in everything you do.',
      color: 'from-rose-400 to-pink-500',
    },
    {
      emoji: '🦋',
      title: 'Your Growth',
      description: 'You\'re always striving to grow and become better, which is truly admirable.',
      color: 'from-purple-400 to-pink-400',
    },
    {
      emoji: '☀️',
      title: 'Your Light',
      description: 'You have a way of brightening spaces and bringing warmth to interactions.',
      color: 'from-yellow-400 to-orange-500',
    },
    {
      emoji: '🎭',
      title: 'Your Humor',
      description: 'Your sense of humor is wonderful and makes conversations so enjoyable.',
      color: 'from-pink-500 to-purple-500',
    },
    {
      emoji: '🌺',
      title: 'Your Compassion',
      description: 'The compassion you show toward others reveals your beautiful soul.',
      color: 'from-rose-400 to-pink-400',
    },
    {
      emoji: '📚',
      title: 'Your Wisdom',
      description: 'You have insights and perspectives that show real depth and understanding.',
      color: 'from-blue-400 to-indigo-400',
    },
    {
      emoji: '💫',
      title: 'You\'re Simply You',
      description: 'Above all, I appreciate you for being exactly who you are – Keshenie Marie Llanos.',
      color: 'from-pink-500 to-purple-500',
    },
  ];

  useEffect(() => {
    // Animate cards appearing one by one
    reasons.forEach((_, index) => {
      setTimeout(() => {
        setVisibleCards(prev => [...prev, index]);
      }, index * 100);
    });
  }, []);

  return (
    <div className="min-h-screen pt-20 pb-16 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-6xl font-bold mb-4 bg-gradient-to-r from-pink-500 via-rose-500 to-purple-500 bg-clip-text text-transparent">
            Why You're Special 💝
          </h1>
          <p className="text-lg md:text-xl text-pink-600 font-light mb-6">
            The wonderful qualities that make Keshenie who she is
          </p>
          <p className="text-md text-gray-600 italic">
            (There are countless reasons, but here are some that stand out)
          </p>
        </div>

        {/* Reasons Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {reasons.map((reason, index) => (
            <div
              key={index}
              className={`backdrop-blur-lg bg-white/40 border border-white/20 rounded-2xl p-6 shadow-xl transform transition-all duration-500 hover:scale-105 hover:shadow-2xl ${
                visibleCards.includes(index) ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
              }`}
            >
              <div className={`w-16 h-16 rounded-full bg-gradient-to-r ${reason.color} flex items-center justify-center text-3xl mb-4 mx-auto shadow-lg`}>
                {reason.emoji}
              </div>
              <h3 className="text-xl font-bold text-gray-800 mb-2 text-center">
                {reason.title}
              </h3>
              <p className="text-gray-600 text-center text-sm leading-relaxed">
                {reason.description}
              </p>
            </div>
          ))}
        </div>

        {/* Bottom Message */}
        <div className="mt-16 backdrop-blur-lg bg-gradient-to-r from-pink-100/50 to-purple-100/50 border border-white/30 rounded-2xl p-8 shadow-xl text-center">
          <p className="text-xl text-gray-700 italic font-serif mb-4">
            "These are just some of the many reasons why you're so special, Keshenie."
          </p>
          <p className="text-2xl font-bold bg-gradient-to-r from-pink-500 to-purple-500 bg-clip-text text-transparent">
            You're truly one of a kind 💕
          </p>
        </div>
      </div>
    </div>
  );
};

export default ReasonsWhy;
