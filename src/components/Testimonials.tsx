import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { TESTIMONIALS } from '../data/mockData';
import { Testimonial } from '../types';
import { Star, Sparkles, Quote, Plus, Check } from 'lucide-react';

export const Testimonials: React.FC = () => {
  const [reviewsList, setReviewsList] = useState<Testimonial[]>(TESTIMONIALS);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [newAuthor, setNewAuthor] = useState('');
  const [newRole, setNewRole] = useState('');
  const [newRating, setNewRating] = useState(5);
  const [newComment, setNewComment] = useState('');
  const [newFavoriteDish, setNewFavoriteDish] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleAddReview = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newAuthor || !newComment) return;

    const newRev: Testimonial = {
      id: `custom-${Date.now()}`,
      author: newAuthor,
      role: newRole || 'Cafe Kulture Guest',
      avatar: `https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=200&q=80`,
      rating: newRating,
      date: 'Just now',
      comment: newComment,
      favoriteDish: newFavoriteDish || 'Specialty Coffee & Brunch',
    };

    setReviewsList([newRev, ...reviewsList]);
    setIsSubmitted(true);
    setTimeout(() => {
      setIsSubmitted(false);
      setIsModalOpen(false);
      setNewAuthor('');
      setNewRole('');
      setNewComment('');
      setNewFavoriteDish('');
    }, 1500);
  };

  return (
    <section id="reviews" className="py-24 bg-[#F9F7F2] text-[#2D2926] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div>
            <div className="mb-3 inline-flex items-center space-x-3">
              <span className="h-[1px] w-12 bg-[#5B6348]"></span>
              <span className="text-[#5B6348] text-xs font-bold uppercase tracking-[0.2em]">
                GUEST REVIEWS & CRITICS
              </span>
            </div>
            <h2 className="font-serif-playfair text-3xl sm:text-5xl font-medium tracking-tight text-[#2D2926]">
              Words from Our Guests
            </h2>
          </div>

          <button
            onClick={() => setIsModalOpen(true)}
            className="olive-btn px-6 py-3 rounded-full text-xs font-bold uppercase tracking-wider inline-flex items-center gap-2 transition-all shadow-sm shrink-0"
          >
            <Plus className="w-4 h-4" />
            <span>Write a Guest Review</span>
          </button>
        </div>

        {/* Reviews Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {reviewsList.map((rev, idx) => (
            <motion.div
              key={rev.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="bg-[#EAE6DF] rounded-[24px] p-8 border border-[#2D2926]/10 hover:border-[#5B6348]/60 transition-all card-shadow relative flex flex-col justify-between space-y-6"
            >
              <div className="space-y-4">
                {/* Header Stars & Quote */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1 text-[#5B6348]">
                    {Array.from({ length: rev.rating }).map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-current" />
                    ))}
                  </div>
                  <Quote className="w-8 h-8 text-[#5B6348]/30" />
                </div>

                <p className="font-serif-playfair text-lg sm:text-xl italic text-[#2D2926]/90 leading-relaxed font-normal">
                  "{rev.comment}"
                </p>
              </div>

              <div className="pt-6 border-t border-[#2D2926]/10 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <img
                    src={rev.avatar}
                    alt={rev.author}
                    className="w-11 h-11 rounded-full object-cover border border-[#5B6348]/40"
                    referrerPolicy="no-referrer"
                  />
                  <div>
                    <h4 className="font-serif-playfair text-base font-semibold text-[#2D2926]">
                      {rev.author}
                    </h4>
                    <span className="text-xs text-[#2D2926]/60 font-sans-manrope">{rev.role}</span>
                  </div>
                </div>

                {rev.favoriteDish && (
                  <div className="text-right hidden sm:block">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-[#5B6348] block">
                      Favorite Order
                    </span>
                    <span className="text-xs text-[#2D2926]/80 font-medium">
                      {rev.favoriteDish}
                    </span>
                  </div>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Review Submission Modal */}
      <AnimatePresence>
        {isModalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4"
            onClick={() => setIsModalOpen(false)}
          >
            <motion.div
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-[#1A1817] text-[#FAF7F2] max-w-lg w-full rounded-3xl p-6 sm:p-8 border border-[#C49A6C]/40 shadow-2xl relative space-y-6"
            >
              <button
                onClick={() => setIsModalOpen(false)}
                className="absolute top-4 right-4 w-8 h-8 rounded-full bg-[#2C1D17] text-white flex items-center justify-center hover:bg-[#3B271E]"
              >
                ✕
              </button>

              <div>
                <span className="text-xs uppercase tracking-widest text-[#C49A6C]">
                  GUESTBOOK ENTRY
                </span>
                <h3 className="font-serif-playfair text-2xl font-semibold mt-1">
                  Share Your Cafe Kulture Story
                </h3>
              </div>

              {isSubmitted ? (
                <div className="text-center py-8 space-y-3">
                  <div className="w-12 h-12 rounded-full bg-[#C49A6C] text-[#1A1817] flex items-center justify-center mx-auto">
                    <Check className="w-6 h-6" />
                  </div>
                  <h4 className="font-serif-playfair text-xl">Thank You for Your Words</h4>
                  <p className="text-xs text-[#E8E2D5]/70">
                    Your review has been added to our guestbook anthology!
                  </p>
                </div>
              ) : (
                <form onSubmit={handleAddReview} className="space-y-4">
                  <div>
                    <label className="block text-xs uppercase tracking-wider text-[#E8E2D5]/80 mb-1">
                      Your Name *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g., Alexandra Wright"
                      value={newAuthor}
                      onChange={(e) => setNewAuthor(e.target.value)}
                      className="w-full px-4 py-2.5 rounded-xl bg-[#2C1D17] border border-[#3B271E] text-xs text-[#FAF7F2] focus:outline-none focus:border-[#C49A6C]"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs uppercase tracking-wider text-[#E8E2D5]/80 mb-1">
                        Profession / Role
                      </label>
                      <input
                        type="text"
                        placeholder="e.g., Coffee Enthusiast"
                        value={newRole}
                        onChange={(e) => setNewRole(e.target.value)}
                        className="w-full px-4 py-2.5 rounded-xl bg-[#2C1D17] border border-[#3B271E] text-xs text-[#FAF7F2] focus:outline-none focus:border-[#C49A6C]"
                      />
                    </div>

                    <div>
                      <label className="block text-xs uppercase tracking-wider text-[#E8E2D5]/80 mb-1">
                        Rating (Stars)
                      </label>
                      <select
                        value={newRating}
                        onChange={(e) => setNewRating(Number(e.target.value))}
                        className="w-full px-4 py-2.5 rounded-xl bg-[#2C1D17] border border-[#3B271E] text-xs text-[#FAF7F2] focus:outline-none focus:border-[#C49A6C]"
                      >
                        <option value={5}>5 Stars ★★★★★</option>
                        <option value={4}>4 Stars ★★★★</option>
                        <option value={3}>3 Stars ★★★</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs uppercase tracking-wider text-[#E8E2D5]/80 mb-1">
                      Your Favorite Order
                    </label>
                    <input
                      type="text"
                      placeholder="e.g., Spanish Latte & Truffle Tagliatelle"
                      value={newFavoriteDish}
                      onChange={(e) => setNewFavoriteDish(e.target.value)}
                      className="w-full px-4 py-2.5 rounded-xl bg-[#2C1D17] border border-[#3B271E] text-xs text-[#FAF7F2] focus:outline-none focus:border-[#C49A6C]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs uppercase tracking-wider text-[#E8E2D5]/80 mb-1">
                      Your Experience Note *
                    </label>
                    <textarea
                      required
                      rows={3}
                      placeholder="Describe the atmosphere, coffee, and dining experience..."
                      value={newComment}
                      onChange={(e) => setNewComment(e.target.value)}
                      className="w-full px-4 py-2.5 rounded-xl bg-[#2C1D17] border border-[#3B271E] text-xs text-[#FAF7F2] focus:outline-none focus:border-[#C49A6C]"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full py-3.5 rounded-full bg-[#C49A6C] text-[#1A1817] font-semibold text-xs uppercase tracking-widest hover:bg-[#B38758] transition-all shadow-lg"
                  >
                    Submit Guest Review
                  </button>
                </form>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
