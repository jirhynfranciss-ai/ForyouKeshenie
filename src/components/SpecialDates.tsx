import { useState, useEffect } from 'react';

interface Countdown {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

const SpecialDates = () => {
  const [countdowns, setCountdowns] = useState<{ [key: string]: Countdown }>({});

  const specialDates = [
    {
      name: "Keshenie's Birthday",
      date: new Date('2025-06-15'),
      emoji: '🎂',
      color: 'from-pink-400 to-rose-400',
      message: 'Celebrating the day an amazing person was born',
    },
    {
      name: 'Friendship Anniversary',
      date: new Date('2025-03-01'),
      emoji: '💝',
      color: 'from-purple-400 to-pink-400',
      message: 'Commemorating the day we connected on Instagram',
    },
    {
      name: 'New Year',
      date: new Date('2026-01-01'),
      emoji: '🎉',
      color: 'from-rose-400 to-red-400',
      message: 'Fresh starts and new possibilities',
    },
  ];

  useEffect(() => {
    const calculateCountdown = (targetDate: Date): Countdown => {
      const now = new Date();
      let target = new Date(targetDate);
      
      // If the date has passed this year, set it to next year
      if (target < now) {
        target.setFullYear(now.getFullYear() + 1);
      }
      
      const difference = target.getTime() - now.getTime();
      
      const days = Math.floor(difference / (1000 * 60 * 60 * 24));
      const hours = Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
      const minutes = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60));
      const seconds = Math.floor((difference % (1000 * 60)) / 1000);
      
      return { days, hours, minutes, seconds };
    };

    const updateCountdowns = () => {
      const newCountdowns: { [key: string]: Countdown } = {};
      specialDates.forEach((date) => {
        newCountdowns[date.name] = calculateCountdown(date.date);
      });
      setCountdowns(newCountdowns);
    };

    updateCountdowns();
    const interval = setInterval(updateCountdowns, 1000);
    
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="min-h-screen pt-20 pb-16 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-6xl font-bold mb-4 bg-gradient-to-r from-pink-500 via-rose-500 to-purple-500 bg-clip-text text-transparent">
            Special Dates 📅
          </h1>
          <p className="text-lg md:text-xl text-pink-600 font-light">
            Counting down to meaningful moments
          </p>
        </div>

        {/* Countdowns Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-8 mb-12">
          {specialDates.map((special, index) => (
            <div
              key={index}
              className="backdrop-blur-lg bg-white/40 border border-white/20 rounded-3xl p-8 shadow-2xl transform transition-all duration-300 hover:scale-105"
            >
              {/* Header */}
              <div className="text-center mb-6">
                <div className={`inline-block w-20 h-20 rounded-full bg-gradient-to-r ${special.color} flex items-center justify-center text-4xl mb-4 shadow-lg`}>
                  {special.emoji}
                </div>
                <h2 className="text-2xl md:text-3xl font-bold text-gray-800 mb-2">
                  {special.name}
                </h2>
                <p className="text-sm md:text-base text-gray-600 italic">
                  {special.message}
                </p>
              </div>

              {/* Countdown */}
              {countdowns[special.name] && (
                <div className="grid grid-cols-4 gap-4">
                  {[
                    { value: countdowns[special.name].days, label: 'Days' },
                    { value: countdowns[special.name].hours, label: 'Hours' },
                    { value: countdowns[special.name].minutes, label: 'Mins' },
                    { value: countdowns[special.name].seconds, label: 'Secs' },
                  ].map((item, idx) => (
                    <div
                      key={idx}
                      className="backdrop-blur-md bg-white/50 rounded-xl p-3 md:p-4 text-center"
                    >
                      <div className={`text-2xl md:text-3xl font-bold bg-gradient-to-r ${special.color} bg-clip-text text-transparent mb-1`}>
                        {item.value}
                      </div>
                      <div className="text-xs md:text-sm text-gray-600 font-medium">
                        {item.label}
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {/* Date Display */}
              <div className="mt-6 text-center">
                <p className="text-sm text-pink-500 font-medium">
                  {special.date.toLocaleDateString('en-US', { 
                    year: 'numeric', 
                    month: 'long', 
                    day: 'numeric' 
                  })}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Special Moments Timeline */}
        <div className="backdrop-blur-lg bg-white/40 border border-white/20 rounded-3xl p-8 md:p-12 shadow-2xl">
          <h2 className="text-3xl font-bold text-center mb-8 bg-gradient-to-r from-pink-500 to-purple-500 bg-clip-text text-transparent">
            Memorable Moments 💖
          </h2>
          
          <div className="space-y-6">
            <div className="flex items-start gap-4">
              <div className="flex-shrink-0 w-12 h-12 rounded-full bg-gradient-to-r from-pink-400 to-rose-400 flex items-center justify-center text-xl">
                📱
              </div>
              <div>
                <h3 className="font-bold text-gray-800 mb-1">First Instagram Connection</h3>
                <p className="text-gray-600 text-sm">The beginning of a meaningful friendship</p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="flex-shrink-0 w-12 h-12 rounded-full bg-gradient-to-r from-rose-400 to-purple-400 flex items-center justify-center text-xl">
                💬
              </div>
              <div>
                <h3 className="font-bold text-gray-800 mb-1">Countless Conversations</h3>
                <p className="text-gray-600 text-sm">Every chat that brought us closer together</p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="flex-shrink-0 w-12 h-12 rounded-full bg-gradient-to-r from-purple-400 to-pink-400 flex items-center justify-center text-xl">
                🌟
              </div>
              <div>
                <h3 className="font-bold text-gray-800 mb-1">Shared Support</h3>
                <p className="text-gray-600 text-sm">Being there for each other through ups and downs</p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="flex-shrink-0 w-12 h-12 rounded-full bg-gradient-to-r from-pink-500 to-purple-500 flex items-center justify-center text-xl">
                ✨
              </div>
              <div>
                <h3 className="font-bold text-gray-800 mb-1">Every Day Together</h3>
                <p className="text-gray-600 text-sm">Each moment of friendship is worth celebrating</p>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Message */}
        <div className="mt-12 text-center backdrop-blur-lg bg-gradient-to-r from-pink-100/50 to-purple-100/50 border border-white/30 rounded-2xl p-6 shadow-xl">
          <p className="text-lg text-gray-700 italic font-serif">
            "Every day is special when you have amazing people in your life."
          </p>
        </div>
      </div>
    </div>
  );
};

export default SpecialDates;
