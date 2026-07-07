import { useState } from 'react';

const OurStory = () => {
  const [selectedMilestone, setSelectedMilestone] = useState<number | null>(null);

  const milestones = [
    {
      date: 'The Beginning',
      title: 'We Connected on Instagram 📱',
      description: 'It all started with a simple follow, maybe a like, and then a message. I reached out on Instagram, not knowing that this conversation would turn into something meaningful. You responded with warmth and kindness, and from that moment, a genuine connection began to form.',
      icon: '💬',
      color: 'from-pink-400 to-rose-400',
    },
    {
      date: 'Getting to Know You',
      title: 'Discovering Your Amazing Personality',
      description: 'As we talked more, I discovered what an incredible person you are. Your sense of humor, your positive outlook, your genuine interest in conversations – every chat revealed something new and wonderful about you. I found myself looking forward to our conversations and the joy they brought.',
      icon: '🌟',
      color: 'from-rose-400 to-purple-400',
    },
    {
      date: 'Building Trust',
      title: 'A Friendship Takes Root',
      description: 'What started as casual chats evolved into something deeper. We shared our thoughts, our dreams, our challenges. You became someone I could talk to openly, someone who listened without judgment, someone who understood. Our friendship began to truly blossom.',
      icon: '🌸',
      color: 'from-purple-400 to-pink-400',
    },
    {
      date: 'Meaningful Moments',
      title: 'Creating Memories Together',
      description: 'Through our conversations, we created countless memories. The jokes we shared, the support we offered each other, the moments of vulnerability and authenticity – each one strengthened our bond. You became more than just a friend; you became someone truly special in my life.',
      icon: '💫',
      color: 'from-pink-500 to-rose-500',
    },
    {
      date: 'Appreciation Grows',
      title: 'Realizing How Special You Are',
      description: 'Over time, I came to truly appreciate the rare and wonderful qualities you possess. Your kindness, your strength, your authenticity – these aren\'t just words, but genuine traits that make you who you are. I feel fortunate to know you and to have you as part of my life.',
      icon: '💝',
      color: 'from-rose-500 to-purple-500',
    },
    {
      date: 'Today & Tomorrow',
      title: 'Gratitude and Hope',
      description: 'Our friendship continues to be a source of joy and inspiration. I\'m grateful for every conversation, every shared moment, every laugh. As for the future? It\'s unwritten, full of possibilities. Whatever it holds, I\'m thankful for the friendship we have and hopeful for the memories we\'ll continue to create.',
      icon: '🌈',
      color: 'from-purple-500 to-pink-500',
    },
  ];

  return (
    <div className="min-h-screen pt-20 pb-16 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-6xl font-bold mb-4 bg-gradient-to-r from-pink-500 via-rose-500 to-purple-500 bg-clip-text text-transparent">
            Our Story 📖
          </h1>
          <p className="text-lg md:text-xl text-pink-600 font-light">
            From an Instagram message to a meaningful friendship
          </p>
        </div>

        {/* Interactive Timeline */}
        <div className="relative">
          {/* Timeline Line */}
          <div className="hidden md:block absolute left-1/2 transform -translate-x-1/2 h-full w-1 bg-gradient-to-b from-pink-300 via-rose-300 to-purple-300 rounded-full"></div>

          {/* Timeline Items */}
          <div className="space-y-12">
            {milestones.map((milestone, index) => (
              <div
                key={index}
                className={`relative flex flex-col md:flex-row items-center ${
                  index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
                }`}
              >
                {/* Content Card */}
                <div className="w-full md:w-5/12 mb-4 md:mb-0">
                  <div
                    onClick={() => setSelectedMilestone(selectedMilestone === index ? null : index)}
                    className={`backdrop-blur-lg bg-white/40 border border-white/20 rounded-2xl p-6 shadow-xl cursor-pointer transform transition-all duration-300 hover:scale-105 ${
                      selectedMilestone === index ? 'scale-105 shadow-2xl' : ''
                    }`}
                  >
                    <div className={`inline-block px-4 py-1 rounded-full bg-gradient-to-r ${milestone.color} text-white text-sm font-medium mb-3`}>
                      {milestone.date}
                    </div>
                    <h3 className="text-2xl font-bold mb-3 text-gray-800">
                      {milestone.title}
                    </h3>
                    <p className={`text-gray-600 leading-relaxed transition-all duration-300 ${
                      selectedMilestone === index ? '' : 'line-clamp-3'
                    }`}>
                      {milestone.description}
                    </p>
                    <button className="mt-4 text-pink-500 font-medium hover:text-pink-600">
                      {selectedMilestone === index ? 'Show less' : 'Read more →'}
                    </button>
                  </div>
                </div>

                {/* Timeline Icon */}
                <div className="hidden md:flex w-2/12 justify-center">
                  <div className={`w-16 h-16 rounded-full bg-gradient-to-r ${milestone.color} flex items-center justify-center text-3xl shadow-lg z-10 border-4 border-white transform transition-all duration-300 hover:scale-125 hover:rotate-12`}>
                    {milestone.icon}
                  </div>
                </div>

                {/* Spacer */}
                <div className="hidden md:block w-5/12"></div>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom Message */}
        <div className="mt-16 text-center backdrop-blur-lg bg-gradient-to-r from-pink-100/50 to-purple-100/50 border border-white/30 rounded-2xl p-8 shadow-xl">
          <p className="text-xl text-gray-700 italic font-serif mb-4">
            "Every friendship has a story, and ours is one I truly treasure."
          </p>
          <p className="text-pink-500 font-medium">
            From Instagram to forever friends 💝
          </p>
        </div>
      </div>
    </div>
  );
};

export default OurStory;
