import { useState } from 'react';

const FutureDreams = () => {
  const [selectedCategory, setSelectedCategory] = useState('experiences');

  const categories = {
    experiences: {
      title: 'Experiences We Could Share 🌟',
      icon: '✨',
      color: 'from-pink-400 to-rose-400',
      items: [
        {
          name: 'Adventure Together',
          emoji: '🗺️',
          description: 'Exploring new places, trying new things, creating unforgettable memories',
          dream: 'Whether near or far, adventures are better with good company',
        },
        {
          name: 'Deep Conversations',
          emoji: '💭',
          description: 'Talking about life, dreams, fears, and everything in between',
          dream: 'The kind of talks that last for hours and leave you feeling understood',
        },
        {
          name: 'Simple Moments',
          emoji: '☕',
          description: 'Coffee dates, casual hangouts, just enjoying each other\'s company',
          dream: 'Sometimes the best memories come from the simplest moments',
        },
        {
          name: 'Shared Laughter',
          emoji: '😄',
          description: 'Inside jokes, funny stories, moments that make us laugh until we cry',
          dream: 'Laughter really is one of life\'s best gifts',
        },
        {
          name: 'Support Through Challenges',
          emoji: '🤝',
          description: 'Being there for each other during the tough times',
          dream: 'True friendship shines brightest when things aren\'t easy',
        },
        {
          name: 'Celebrating Victories',
          emoji: '🎉',
          description: 'Being there for each other\'s achievements and milestones',
          dream: 'Your wins are worth celebrating, and I want to be there for them',
        },
      ],
    },
    hopes: {
      title: 'Personal Hopes for You 💫',
      icon: '🌟',
      color: 'from-purple-400 to-pink-400',
      items: [
        {
          name: 'Achieve Your Dreams',
          emoji: '🎯',
          description: 'Whatever goals you\'re working toward, I hope you reach them',
          dream: 'You have the ability to accomplish amazing things',
        },
        {
          name: 'Find Happiness',
          emoji: '😊',
          description: 'True, deep happiness in whatever form it takes for you',
          dream: 'You deserve all the joy life has to offer',
        },
        {
          name: 'Stay Healthy',
          emoji: '💪',
          description: 'Physical, mental, and emotional well-being',
          dream: 'Your health and wellness matter so much',
        },
        {
          name: 'Grow and Flourish',
          emoji: '🌱',
          description: 'Continuous personal growth and becoming who you want to be',
          dream: 'May you always be evolving into your best self',
        },
        {
          name: 'Be Surrounded by Love',
          emoji: '💖',
          description: 'People who appreciate you, support you, and treat you well',
          dream: 'You deserve to be surrounded by genuine care and kindness',
        },
        {
          name: 'Find Peace',
          emoji: '🕊️',
          description: 'Inner peace, contentment, and freedom from unnecessary stress',
          dream: 'May you find calm even in life\'s storms',
        },
      ],
    },
    possibilities: {
      title: 'Future Possibilities 🌈',
      icon: '💫',
      color: 'from-rose-400 to-purple-400',
      items: [
        {
          name: 'Continued Friendship',
          emoji: '👥',
          description: 'Staying connected and being part of each other\'s lives',
          dream: 'No matter where life takes us, I hope we remain friends',
        },
        {
          name: 'Growing Closer',
          emoji: '💕',
          description: 'Our friendship continuing to deepen and strengthen',
          dream: 'The best friendships grow stronger with time',
        },
        {
          name: 'New Memories',
          emoji: '📸',
          description: 'Creating countless new memories and shared experiences',
          dream: 'Each new experience adds to our story',
        },
        {
          name: 'Whatever Unfolds Naturally',
          emoji: '🦋',
          description: 'Being open to however our relationship evolves',
          dream: 'The future is unwritten, and that\'s okay',
        },
        {
          name: 'Mutual Support',
          emoji: '🌟',
          description: 'Continuing to encourage and uplift each other',
          dream: 'Having someone in your corner makes all the difference',
        },
        {
          name: 'Authentic Connection',
          emoji: '✨',
          description: 'Maintaining the genuine, honest connection we have',
          dream: 'Real connections are rare and worth nurturing',
        },
      ],
    },
  };

  type CategoryKey = keyof typeof categories;
  const currentCategory = categories[selectedCategory as CategoryKey];

  return (
    <div className="min-h-screen pt-20 pb-16 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-6xl font-bold mb-4 bg-gradient-to-r from-pink-500 via-rose-500 to-purple-500 bg-clip-text text-transparent">
            Hope for the Future ✨
          </h1>
          <p className="text-lg md:text-xl text-pink-600 font-light">
            Dreams, hopes, and possibilities for tomorrow
          </p>
        </div>

        {/* Category Selector */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {Object.entries(categories).map(([key, category]) => (
            <button
              key={key}
              onClick={() => setSelectedCategory(key)}
              className={`px-6 py-3 rounded-full font-medium transition-all duration-300 ${
                selectedCategory === key
                  ? `bg-gradient-to-r ${category.color} text-white shadow-lg scale-105`
                  : 'bg-white/40 backdrop-blur-lg text-gray-700 hover:bg-white/60 border border-white/20'
              }`}
            >
              <span className="mr-2">{category.icon}</span>
              {category.title.split(' ')[0]} {category.title.split(' ')[1]}
            </button>
          ))}
        </div>

        {/* Category Title */}
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-gray-800">
          {currentCategory.title}
        </h2>

        {/* Dreams Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {currentCategory.items.map((item, index) => (
            <div
              key={index}
              className="backdrop-blur-lg bg-white/40 border border-white/20 rounded-2xl p-6 shadow-xl transform transition-all duration-300 hover:scale-105 hover:shadow-2xl group"
            >
              <div className={`w-16 h-16 rounded-full bg-gradient-to-r ${currentCategory.color} flex items-center justify-center text-3xl mb-4 shadow-lg group-hover:scale-110 transition-transform`}>
                {item.emoji}
              </div>
              <h3 className="text-xl font-bold text-gray-800 mb-3">
                {item.name}
              </h3>
              <p className="text-gray-600 text-sm mb-3 leading-relaxed">
                {item.description}
              </p>
              <div className="pt-3 border-t border-pink-200">
                <p className="text-pink-600 text-sm italic">
                  ✨ {item.dream}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom Message */}
        <div className="mt-16 backdrop-blur-lg bg-gradient-to-r from-pink-100/50 to-purple-100/50 border border-white/30 rounded-3xl p-8 md:p-12 shadow-xl text-center">
          <h3 className="text-2xl md:text-3xl font-bold mb-4 bg-gradient-to-r from-pink-500 to-purple-500 bg-clip-text text-transparent">
            What I Know for Sure
          </h3>
          <p className="text-lg md:text-xl text-gray-700 leading-relaxed mb-6">
            I don't know exactly what the future holds for us, Keshenie. Maybe we'll remain close friends. 
            Maybe something more will develop naturally over time. Maybe life will take us in different directions. 
            What I do know is that right now, I'm grateful for our friendship and hopeful about whatever comes next.
          </p>
          <p className="text-lg md:text-xl text-gray-700 leading-relaxed mb-6">
            Whatever the future brings, I hope it's filled with happiness, growth, and wonderful experiences for you. 
            And if I can be part of that journey in any way, I'd be honored.
          </p>
          <p className="text-xl font-medium text-pink-600">
            Here's to hope, possibilities, and genuine friendship 💕✨
          </p>
        </div>

        {/* Closing Thoughts */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="backdrop-blur-lg bg-white/40 border border-white/20 rounded-xl p-6 text-center shadow-lg">
            <div className="text-3xl mb-3">🙏</div>
            <h4 className="font-bold text-gray-800 mb-2">Gratitude</h4>
            <p className="text-sm text-gray-600">For the friendship we have right now</p>
          </div>
          <div className="backdrop-blur-lg bg-white/40 border border-white/20 rounded-xl p-6 text-center shadow-lg">
            <div className="text-3xl mb-3">💫</div>
            <h4 className="font-bold text-gray-800 mb-2">Hope</h4>
            <p className="text-sm text-gray-600">For whatever beautiful things the future may hold</p>
          </div>
          <div className="backdrop-blur-lg bg-white/40 border border-white/20 rounded-xl p-6 text-center shadow-lg">
            <div className="text-3xl mb-3">🤍</div>
            <h4 className="font-bold text-gray-800 mb-2">Respect</h4>
            <p className="text-sm text-gray-600">For your feelings, your journey, and your choices</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FutureDreams;
