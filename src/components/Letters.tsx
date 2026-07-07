import { useState } from 'react';

const Letters = () => {
  const [selectedLetter, setSelectedLetter] = useState<number | null>(0);

  const letters = [
    {
      title: 'Dear Keshenie',
      date: 'A Letter of Gratitude',
      content: `Dear Keshenie Marie Llanos,

I wanted to take a moment to write you this letter – something more thoughtful than a quick message, something that truly expresses what your friendship means to me.

From the moment we connected on Instagram, you've been a bright spot in my life. Your kindness, your genuine nature, and your positive energy are qualities that I deeply admire and appreciate. You have a way of making people feel valued and heard, and I'm grateful to be on the receiving end of that gift.

Thank you for being yourself – authentically, unapologetically you. In a world where so many people wear masks, your genuine spirit is refreshing and inspiring. You don't just talk about kindness; you live it. You don't just wish people well; you actively support and encourage them.

Our conversations, whether deep or lighthearted, always leave me feeling better than before. You have a gift for bringing joy and perspective to any situation. Your laughter is contagious, your optimism is uplifting, and your friendship is a treasure I don't take for granted.

Thank you for being such an amazing friend. Thank you for the memories we've already created and for being open to the ones we'll make in the future.

With sincere appreciation,
Your Friend 💝`,
    },
    {
      title: 'You Inspire Me',
      date: 'Words of Encouragement',
      content: `Dear Keshenie,

I wanted you to know something important: you inspire me. And I don't say that lightly.

I see the strength you carry, even when things aren't easy. I see how you lift others up, even when you might be struggling yourself. I see your determination to grow, to learn, to become the best version of yourself. These aren't small things – they're remarkable qualities that make you who you are.

You have dreams and goals, and I believe in every single one of them. Whatever you set your mind to, I know you have the ability to achieve it. Your dedication, your intelligence, and your heart will take you far in life.

On the days when you doubt yourself (because we all have those days), I hope you'll remember this: you are capable, you are worthy, and you are enough. Exactly as you are right now, while also having unlimited potential to grow.

Keep being the amazing person you are. Keep chasing your dreams. Keep being kind to yourself and others. The world needs more people like you, Keshenie.

I'm rooting for you, always.

With admiration and support,
Your Friend 🌟`,
    },
    {
      title: 'What You Mean to Me',
      date: 'Honest Feelings',
      content: `Dear Keshenie,

There are some things I need you to know – honest thoughts and feelings that I want to share with you.

You've become someone truly special in my life. Our friendship started simply enough, but it has grown into something I genuinely treasure. You're not just another person I talk to online; you're someone whose happiness matters to me, whose dreams I care about, whose well-being I think about.

I appreciate the way you make me feel comfortable being myself. With you, I don't have to pretend or put on a front. You accept people as they are, and that's a rare and beautiful quality.

I want to be honest about something else: I care about you deeply. As a friend, absolutely, but perhaps in ways that go beyond that too. I don't know exactly what the future holds for us – maybe we'll remain close friends, maybe something more will develop naturally over time, or maybe our paths will take us in different directions. I'm okay with not knowing, because right now, what we have is genuine and meaningful.

What I do know is this: you deserve someone who sees your worth, who appreciates you for who you are, who supports your dreams and celebrates your victories. You deserve kindness, respect, understanding, and genuine care. And whatever role I play in your life, I want to offer you all of those things.

Thank you for being you, Keshenie. Thank you for this friendship.

With genuine care,
Your Friend 💖`,
    },
    {
      title: 'Hope for Tomorrow',
      date: 'Looking Forward',
      content: `Dear Keshenie,

When I think about the future, I feel hopeful. Not because I can predict what will happen, but because I believe in the strength of genuine connections and the power of staying open to possibilities.

I hope we continue to be part of each other's lives. I hope we continue to share conversations that make us laugh, think, and feel understood. I hope we continue to support each other through challenges and celebrate each other's wins.

Beyond that, I'm open to whatever unfolds naturally. I believe that the best relationships – whether friendships or something more – aren't forced or rushed. They grow organically, at the right pace, when both people are ready and willing.

What I can promise you is this: I'll be here as a friend who truly cares about your happiness. I'll be someone you can count on for honesty, support, and genuine kindness. I'll respect your feelings, your boundaries, and your journey.

The future is unwritten, Keshenie, and that's okay. What matters most is that right now, in this moment, I'm grateful to know you and to have you as part of my life.

Here's to the memories we've made and the ones still to come, whatever they may be.

With hope and appreciation,
Your Friend 💕✨`,
    },
  ];

  return (
    <div className="min-h-screen pt-20 pb-16 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-6xl font-bold mb-4 bg-gradient-to-r from-pink-500 via-rose-500 to-purple-500 bg-clip-text text-transparent">
            Letters for You 💌
          </h1>
          <p className="text-lg md:text-xl text-pink-600 font-light">
            Heartfelt words written just for Keshenie
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Letter Selection */}
          <div className="md:col-span-1 space-y-4">
            {letters.map((letter, index) => (
              <div
                key={index}
                onClick={() => setSelectedLetter(index)}
                className={`backdrop-blur-lg bg-white/40 border border-white/20 rounded-xl p-4 cursor-pointer transform transition-all duration-300 hover:scale-105 ${
                  selectedLetter === index ? 'bg-gradient-to-r from-pink-200/50 to-purple-200/50 shadow-2xl scale-105' : 'shadow-lg'
                }`}
              >
                <h3 className="font-bold text-gray-800 mb-1">{letter.title}</h3>
                <p className="text-sm text-pink-500">{letter.date}</p>
              </div>
            ))}
          </div>

          {/* Letter Content */}
          <div className="md:col-span-2">
            {selectedLetter !== null && (
              <div className="backdrop-blur-lg bg-white/40 border border-white/20 rounded-2xl p-8 md:p-12 shadow-2xl transform transition-all duration-500 animate-fade-in">
                <div className="mb-6">
                  <h2 className="text-3xl font-bold text-gray-800 mb-2 font-serif">
                    {letters[selectedLetter].title}
                  </h2>
                  <p className="text-pink-500 italic text-sm">
                    {letters[selectedLetter].date}
                  </p>
                </div>
                
                <div className="prose prose-lg max-w-none">
                  <p className="text-gray-700 leading-relaxed whitespace-pre-line font-serif text-lg">
                    {letters[selectedLetter].content}
                  </p>
                </div>

                <div className="mt-8 pt-6 border-t border-pink-200">
                  <p className="text-center text-pink-400 text-sm italic">
                    Written with sincerity and care 💝
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Bottom decoration */}
        <div className="mt-12 text-center">
          <p className="text-pink-400 text-sm">
            ✉️ Each letter carries genuine appreciation and care ✉️
          </p>
        </div>
      </div>
    </div>
  );
};

export default Letters;
