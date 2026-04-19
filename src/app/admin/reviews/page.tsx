"use client";
import { useState, useEffect } from 'react';
import { MessageSquare, Star, Reply, Trash2, CheckCircle2, Clock, Mail, User, Loader2 } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function ReviewsPage() {
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [replyId, setReplyId] = useState<string | null>(null);
  const [replyText, setReplyText] = useState('');

  useEffect(() => {
    fetchReviews();
  }, []);

  const fetchReviews = async () => {
    try {
      const res = await fetch('/api/reviews');
      const data = await res.json();
      if (data.success) setReviews(data.data);
    } catch (error) {
      console.error('Failed to fetch reviews:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleApprove = async (id: string) => {
    try {
      await fetch(`/api/reviews/${id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ isApproved: true }),
      });
      fetchReviews();
    } catch (error) {
      console.error('Failed to approve review:', error);
    }
  };

  const handleReply = async (id: string) => {
    try {
      await fetch(`/api/reviews/${id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ adminReply: replyText }),
      });
      setReplyId(null);
      setReplyText('');
      fetchReviews();
    } catch (error) {
      console.error('Failed to send reply:', error);
    }
  };

  const deleteReview = async (id: string) => {
    if (!confirm('Are you sure?')) return;
    try {
      await fetch(`/api/reviews/${id}`, { method: 'DELETE' });
      fetchReviews();
    } catch (error) {
      console.error('Failed to delete review:', error);
    }
  };

  return (
    <div className="p-8 md:p-12 bg-warm-white min-h-screen">
      <div className="max-w-6xl mx-auto">
        <div className="mb-12">
          <h1 className="font-serif text-4xl text-charcoal italic">Scent Testimonials</h1>
          <p className="text-[10px] uppercase tracking-[0.2em] text-charcoal/40 font-bold mt-2">Manage customer feedback and olfactory experiences</p>
        </div>

        {loading ? (
          <div className="h-64 flex flex-col items-center justify-center text-charcoal/20">
            <Loader2 className="h-10 w-10 animate-spin mb-4" />
            <p className="font-sans text-[10px] uppercase tracking-widest font-bold">Reading the Vault...</p>
          </div>
        ) : reviews.length > 0 ? (
          <div className="space-y-6">
            {reviews.map((review: any) => (
              <motion.div 
                layout
                key={review._id}
                className="bg-white rounded-2xl p-6 border border-charcoal/5 shadow-sm overflow-hidden"
              >
                <div className="flex flex-col md:flex-row md:items-start justify-between gap-6">
                  {/* Review Info */}
                  <div className="flex-1 space-y-4">
                    <div className="flex items-center gap-4">
                      <div className="flex text-gold">
                        {[...Array(5)].map((_, i) => (
                          <Star key={i} className={`h-4 w-4 ${i < review.rating ? 'fill-current' : 'opacity-20'}`} />
                        ))}
                      </div>
                      <span className={`text-[10px] uppercase tracking-widest font-bold flex items-center gap-1.5 ${review.isApproved ? 'text-sage' : 'text-gold'}`}>
                        {review.isApproved ? <><CheckCircle2 className="h-3 w-3" /> Approved</> : <><Clock className="h-3 w-3" /> Pending</>}
                      </span>
                    </div>

                    <div>
                      <h4 className="font-sans font-bold text-charcoal text-lg tracking-tight mb-1">{review.comment}</h4>
                      <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-[10px] uppercase tracking-widest font-bold text-charcoal/40">
                        <span className="flex items-center gap-1.5 text-charcoal"><User className="h-3 w-3" /> {review.userName}</span>
                        <span className="flex items-center gap-1.5"><Mail className="h-3 w-3" /> {review.userEmail}</span>
                        <span className="flex items-center gap-1.5"><MessageSquare className="h-3 w-3" /> Product: {review.productId?.name}</span>
                        <span>{new Date(review.createdAt).toLocaleDateString()}</span>
                      </div>
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="flex items-center gap-2">
                    {!review.isApproved && (
                      <button 
                        onClick={() => handleApprove(review._id)}
                        className="px-4 py-2 bg-sage/10 text-sage hover:bg-sage/20 rounded-lg text-[10px] uppercase tracking-widest font-bold transition-all"
                      >
                        Approve
                      </button>
                    )}
                    <button 
                      onClick={() => {
                        setReplyId(review._id);
                        setReplyText(review.adminReply || '');
                      }}
                      className="p-2 hover:bg-charcoal/5 rounded-lg text-charcoal/40 hover:text-charcoal transition-colors focus:ring-2 focus:ring-sage/20 outline-none"
                    >
                      <Reply className="h-4 w-4" />
                    </button>
                    <button 
                      onClick={() => deleteReview(review._id)}
                      className="p-2 hover:bg-terracotta/5 rounded-lg text-charcoal/20 hover:text-terracotta transition-colors"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </div>

                {/* Reply Section */}
                <AnimatePresence>
                  {(replyId === review._id || review.adminReply) && (
                    <motion.div 
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      className="mt-6 pt-6 border-t border-charcoal/5"
                    >
                      {replyId === review._id ? (
                        <div className="space-y-4">
                          <textarea 
                            value={replyText}
                            onChange={(e) => setReplyText(e.target.value)}
                            placeholder="Craft a response to this experience..."
                            className="w-full bg-cream/30 border border-charcoal/10 rounded-xl p-4 font-sans text-sm focus:ring-2 focus:ring-sage/20 outline-none transition-all h-24 resize-none"
                          />
                          <div className="flex justify-end gap-3">
                            <button onClick={() => setReplyId(null)} className="text-[10px] uppercase font-bold text-charcoal/40 hover:text-charcoal">Discard</button>
                            <button onClick={() => handleReply(review._id)} className="px-6 py-2 bg-charcoal text-cream rounded-lg text-[10px] uppercase tracking-widest font-bold shadow-lg hover:shadow-xl transition-all">Send Reply</button>
                          </div>
                        </div>
                      ) : (
                        <div className="bg-cream/30 rounded-xl p-4 border border-sage/10">
                          <p className="text-[10px] uppercase tracking-widest font-bold text-sage mb-2 flex items-center gap-1.5"><Reply className="h-3 w-3" /> Concierge Reply</p>
                          <p className="font-sans text-sm text-charcoal/80 italic">"{review.adminReply}"</p>
                        </div>
                      )}
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            ))}
          </div>
        ) : (
          <div className="h-64 flex flex-col items-center justify-center text-charcoal/10 border-2 border-dashed border-charcoal/5 rounded-3xl">
            <MessageSquare className="h-16 w-16 mb-4 opacity-5" />
            <p className="font-serif text-xl italic text-charcoal/40">No testimonials shared yet</p>
          </div>
        )}
      </div>
    </div>
  );
}
