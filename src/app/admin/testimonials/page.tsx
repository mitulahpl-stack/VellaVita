"use client";
import { useState, useEffect } from 'react';
import { Plus, Trash2, Quote, Check, X, Star, User, Image as ImageIcon, Loader2, Edit3 } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { MediaPicker } from '@/src/components/admin/MediaPicker';

export default function TestimonialsPage() {
  const [testimonials, setTestimonials] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [mediaPickerOpen, setMediaPickerOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  
  const [formData, setFormData] = useState({
    name: '',
    role: '',
    image: '',
    content: '',
    rating: 5,
    order: 0,
    isActive: true,
  });

  useEffect(() => {
    fetchTestimonials();
  }, []);

  const fetchTestimonials = async () => {
    try {
      const res = await fetch('/api/testimonials');
      const data = await res.json();
      if (data.success) setTestimonials(data.data);
    } catch (error) {
      console.error('Failed to fetch testimonials:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleEdit = (t: any) => {
    setEditingId(t._id);
    setFormData({
      name: t.name,
      role: t.role || '',
      image: t.image || '',
      content: t.content,
      rating: t.rating,
      order: t.order || 0,
      isActive: t.isActive,
    });
    setIsModalOpen(true);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const url = editingId ? `/api/testimonials/${editingId}` : '/api/testimonials';
      const method = editingId ? 'PATCH' : 'POST';

      const res = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });
      const data = await res.json();
      if (data.success) {
        setIsModalOpen(false);
        setEditingId(null);
        setFormData({ name: '', role: '', image: '', content: '', rating: 5, order: 0, isActive: true });
        fetchTestimonials();
      }
    } catch (error) {
      console.error('Failed to save testimonial:', error);
    }
  };

  const deleteTestimonial = async (id: string) => {
    if (!confirm('Are you sure?')) return;
    try {
      await fetch(`/api/testimonials/${id}`, { method: 'DELETE' });
      fetchTestimonials();
    } catch (error) {
      console.error('Failed to delete testimonial:', error);
    }
  };

  return (
    <div className="p-8 md:p-12 bg-warm-white min-h-screen">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-12">
          <div>
            <h1 className="font-serif text-4xl text-charcoal italic">Customer Stories</h1>
            <p className="text-[10px] uppercase tracking-[0.2em] text-charcoal/40 font-bold mt-2">Manage featured testimonials on the home page</p>
          </div>
          <button 
            onClick={() => {
              setEditingId(null);
              setFormData({ name: '', role: '', image: '', content: '', rating: 5, order: 0, isActive: true });
              setIsModalOpen(true);
            }}
            className="flex items-center justify-center gap-2 px-6 py-3 bg-charcoal text-cream rounded-xl font-sans text-xs uppercase tracking-widest font-bold hover:bg-black transition-all shadow-lg"
          >
            <Plus className="h-4 w-4" /> Add Story
          </button>
        </div>

        {loading ? (
          <div className="h-64 flex flex-col items-center justify-center text-charcoal/20">
            <Loader2 className="h-10 w-10 animate-spin mb-4" />
            <p className="font-sans text-[10px] uppercase tracking-widest font-bold">Curating Experiences...</p>
          </div>
        ) : testimonials.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {testimonials.map((t: any) => (
              <motion.div layout key={t._id} className="bg-white rounded-3xl p-8 border border-charcoal/5 shadow-sm space-y-6 relative overflow-hidden group">
                <div className="flex items-start justify-between relative z-10">
                  <div className="flex items-center gap-4">
                    <div className="h-14 w-14 rounded-2xl overflow-hidden bg-cream border-2 border-warm-white flex-shrink-0">
                      {t.image ? <img src={t.image} className="w-full h-full object-cover" /> : <div className="w-full h-full flex items-center justify-center text-charcoal/20"><User /></div>}
                    </div>
                    <div>
                      <h3 className="font-sans font-bold text-charcoal tracking-tight">{t.name}</h3>
                      <p className="text-[10px] uppercase tracking-widest text-charcoal/40 font-bold">{t.role || 'Gourmet Scent Lover'}</p>
                    </div>
                  </div>
                  <div className="flex gap-1">
                    <button onClick={() => handleEdit(t)} className="p-2 text-charcoal/20 hover:text-sage transition-colors"><Edit3 className="h-4 w-4" /></button>
                    <button onClick={() => deleteTestimonial(t._id)} className="p-2 text-charcoal/20 hover:text-terracotta transition-colors"><Trash2 className="h-4 w-4" /></button>
                  </div>
                </div>

                <div className="flex text-gold relative z-10">
                  {[...Array(5)].map((_, i) => (<Star key={i} className={`h-3 w-3 ${i < t.rating ? 'fill-current' : 'opacity-20'}`} />))}
                </div>

                <p className="font-serif text-lg italic text-charcoal/80 leading-relaxed relative z-10">"{t.content}"</p>

                <div className="pt-4 border-t border-charcoal/5 flex justify-between items-center text-[10px] uppercase tracking-widest font-bold relative z-10 text-charcoal/30">
                  <span>Display Order: {t.order}</span>
                  <span className={t.isActive ? 'text-sage' : 'text-charcoal/20'}>{t.isActive ? 'Live on Site' : 'Draft'}</span>
                </div>

                <Quote className="absolute -bottom-4 -right-4 h-24 w-24 text-charcoal/[0.02] -rotate-12 transition-transform group-hover:scale-110" />
              </motion.div>
            ))}
          </div>
        ) : (
          <div className="h-64 flex flex-col items-center justify-center text-charcoal/10 border-2 border-dashed border-charcoal/5 rounded-3xl">
            <Quote className="h-16 w-16 mb-4 opacity-5" />
            <p className="font-serif text-xl italic text-charcoal/40">No stories featured yet</p>
          </div>
        )}
      </div>

      {/* Add/Edit Modal */}
      <AnimatePresence>
        {isModalOpen && (
          <div className="fixed inset-0 z-[60] flex items-center justify-center p-4">
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setIsModalOpen(false)} className="absolute inset-0 bg-charcoal/40 backdrop-blur-sm" />
            <motion.div initial={{ opacity: 0, scale: 0.9, y: 20 }} animate={{ opacity: 1, scale: 1, y: 0 }} exit={{ opacity: 0, scale: 0.9, y: 20 }} className="relative w-full max-w-xl bg-white rounded-3xl shadow-2xl p-10">
              <h2 className="font-serif text-3xl text-charcoal italic mb-8">{editingId ? 'Edit Story' : 'Feature a New Story'}</h2>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-[10px] uppercase tracking-widest text-charcoal/40 font-bold">Author Name</label>
                    <input required value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} className="w-full bg-cream/20 border border-charcoal/10 rounded-xl px-4 py-3 outline-none font-sans text-sm" placeholder="e.g. Julianna Saint" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] uppercase tracking-widest text-charcoal/40 font-bold">Designation</label>
                    <input value={formData.role} onChange={e => setFormData({...formData, role: e.target.value})} className="w-full bg-cream/20 border border-charcoal/10 rounded-xl px-4 py-3 outline-none font-sans text-sm" placeholder="e.g. Perfume Aficionado" />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-[10px] uppercase tracking-widest text-charcoal/40 font-bold">Avatar</label>
                  <div className="flex gap-4 items-center">
                    <div className="h-16 w-16 rounded-2xl bg-cream border border-charcoal/5 flex-shrink-0 overflow-hidden">
                      {formData.image ? <img src={formData.image} className="w-full h-full object-cover" /> : <div className="w-full h-full flex items-center justify-center text-charcoal/20"><ImageIcon /></div>}
                    </div>
                    <button type="button" onClick={() => setMediaPickerOpen(true)} className="px-6 py-3 bg-warm-white border border-charcoal/10 rounded-xl text-[10px] uppercase tracking-widest font-bold hover:bg-cream transition-colors">Select From Library</button>
                    {formData.image && <button type="button" onClick={() => setFormData({...formData, image: ''})} className="text-[10px] uppercase font-bold text-terracotta/60 hover:text-terracotta">Remove</button>}
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-[10px] uppercase tracking-widest text-charcoal/40 font-bold">The Testimonial</label>
                  <textarea required value={formData.content} onChange={e => setFormData({...formData, content: e.target.value})} className="w-full bg-cream/20 border border-charcoal/10 rounded-xl px-4 py-4 outline-none font-sans text-sm h-32 resize-none" placeholder="Describe their experience..." />
                </div>

                <div className="grid grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-[10px] uppercase tracking-widest text-charcoal/40 font-bold">Rating</label>
                    <select value={formData.rating} onChange={e => setFormData({...formData, rating: parseInt(e.target.value)})} className="w-full bg-cream/20 border border-charcoal/10 rounded-xl px-4 py-3 outline-none font-sans text-sm"><option value="5">5 Platinum Stars</option><option value="4">4 Gold Stars</option><option value="3">3 Stars</option></select>
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] uppercase tracking-widest text-charcoal/40 font-bold">Position Order</label>
                    <input type="number" value={formData.order} onChange={e => setFormData({...formData, order: parseInt(e.target.value)})} className="w-full bg-cream/20 border border-charcoal/10 rounded-xl px-4 py-3 outline-none font-sans text-sm" />
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <input type="checkbox" checked={formData.isActive} onChange={e => setFormData({...formData, isActive: e.target.checked})} className="rounded text-sage" />
                  <label className="text-[10px] uppercase tracking-widest text-charcoal/40 font-bold">Show on Live Website</label>
                </div>

                <div className="flex gap-4 pt-4">
                  <button type="button" onClick={() => setIsModalOpen(false)} className="flex-1 py-4 text-[10px] uppercase tracking-widest font-bold text-charcoal/40 hover:text-charcoal transition-colors">Discard</button>
                  <button type="submit" className="flex-[2] py-4 bg-charcoal text-cream rounded-xl text-[10px] uppercase tracking-widest font-bold hover:bg-black shadow-lg">
                    {editingId ? 'Update Story' : 'Publish Story'}
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {mediaPickerOpen && (
          <MediaPicker 
            allowedTypes={['image']} 
            onClose={() => setMediaPickerOpen(false)} 
            onSelect={(url) => setFormData({...formData, image: url})} 
          />
        )}
      </AnimatePresence>
    </div>
  );
}
