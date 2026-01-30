import React from 'react';

const ReviewCard: React.FC<{ name: string; date: string; rating: number; text: string }> = ({ name, date, rating, text }) => (
  <div className="bg-white p-8 rounded-2xl shadow-lg border-t-4 border-mexican-gold flex flex-col items-center text-center">
    <div className="flex gap-1 mb-4">
      {[...Array(5)].map((_, i) => (
        <svg key={i} className={`w-5 h-5 ${i < rating ? 'text-mexican-gold' : 'text-gray-300'}`} fill="currentColor" viewBox="0 0 20 20">
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
    </div>
    <p className="text-gray-600 mb-6 italic text-lg line-clamp-4">"{text}"</p>
    <div className="mt-auto">
      <h4 className="text-lg font-bold text-gray-900 font-display">{name}</h4>
      <span className="text-gray-400 text-sm">{date}</span>
    </div>
  </div>
);

const Reviews: React.FC = () => {
  return (
    <section className="py-20 bg-mexican-green text-white relative overflow-hidden">
      {/* Decorative background pattern */}
      <div className="absolute inset-0 opacity-10 pointer-events-none" style={{ backgroundImage: 'radial-gradient(circle, #ffffff 1px, transparent 1px)', backgroundSize: '30px 30px' }}></div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-16">
          <span className="text-mexican-gold font-bold uppercase tracking-widest text-sm">Guestbook</span>
          <h2 className="text-4xl md:text-5xl font-bold mt-2 mb-6 font-display">What Our Guests Say</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <ReviewCard
            name="Sarah Johnson"
            date="October 2023"
            rating={5}
            text="The best Mexican food I've had outside of Mexico City. The ambiance is stunning and the service was impeccable. Highly recommend the Al Pastor tacos!"
          />
          <ReviewCard
            name="Michael Chen"
            date="November 2023"
            rating={5}
            text="Absolute gem! The cocktails are works of art and the food is bursting with flavor. A perfect spot for date night."
          />
          <ReviewCard
            name="Emily Davis"
            date="September 2023"
            rating={4}
            text="Great vibe and delicious food. It gets a bit busy on weekends, but the wait is totally worth it. The fresh guacamole is a must-try."
          />
        </div>
      </div>
    </section>
  );
};

export default Reviews;
