"use client";
import { useState, useEffect } from 'react';
import { X, Upload, Save, Sparkles, Image as ImageIcon, Video, Plus, Trash2, GripVertical, AlertCircle } from 'lucide-react';
import { motion, AnimatePresence, Reorder } from 'framer-motion';
import { MediaPicker } from './MediaPicker';

interface ProductFormProps {
  product?: any;
  onClose: () => void;
  onSuccess: () => void;
}

export function ProductForm({ product, onClose, onSuccess }: ProductFormProps) {
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    price: '',
    originalPrice: '',
    media: [] as { url: string; type: 'image' | 'video' }[],
    badge: '',
    category: 'Floral',
    description: '',
    longDescription: '',
    isSoldOut: false,
    notes: {
      top: '',
      heart: '',
      base: ''
    }
  });

  const [mediaPickerConfig, setMediaPickerConfig] = useState<{ open: boolean; type: 'image' | 'video' | null }>({
    open: false,
    type: null
  });

  useEffect(() => {
    if (product) {
      // Handle legacy image/images/videos fields
      const initialMedia = product.media || [];
      if (initialMedia.length === 0) {
        if (product.images) {
          product.images.forEach((img: string) => initialMedia.push({ url: img, type: 'image' }));
        } else if (product.image) {
          initialMedia.push({ url: product.image, type: 'image' });
        }
        if (product.videos) {
          product.videos.forEach((vid: string) => initialMedia.push({ url: vid, type: 'video' }));
        }
      }

      setFormData({
        name: product.name,
        price: product.price.toString(),
        originalPrice: product.originalPrice?.toString() || '',
        media: initialMedia,
        badge: product.badge || '',
        category: product.category,
        description: product.description,
        longDescription: product.longDescription,
        isSoldOut: product.isSoldOut || false,
        notes: {
          top: product.notes?.top || '',
          heart: product.notes?.heart || '',
          base: product.notes?.base || ''
        }
      });
    }
  }, [product]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.media.length === 0) {
      alert('Please add at least one fragrance image');
      return;
    }
    setLoading(true);

    const payload = {
      ...formData,
      price: parseFloat(formData.price),
      originalPrice: formData.originalPrice ? parseFloat(formData.originalPrice) : undefined,
    };

    try {
      const url = product ? `/api/products/${product._id}` : '/api/products';
      const method = product ? 'PUT' : 'POST';

      const res = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      if (res.ok) {
        onSuccess();
        onClose();
      }
    } catch (error) {
      console.error('Failed to save product:', error);
    } finally {
      setLoading(false);
    }
  };

  const removeMedia = (index: number) => {
    setFormData(prev => ({
      ...prev,
      media: prev.media.filter((_, i) => i !== index)
    }));
  };

  const addMedia = (url: string) => {
    const type = mediaPickerConfig.type === 'video' ? 'video' : 'image';
    setFormData(prev => ({
      ...prev,
      media: [...prev.media, { url, type }]
    }));
  };

  const handleReorder = (newOrder: any[]) => {
    setFormData(prev => ({ ...prev, media: newOrder }));
  };

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center p-4">
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose} className="absolute inset-0 bg-charcoal/40 backdrop-blur-sm" />
      
      <motion.div 
        initial={{ opacity: 0, scale: 0.9, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.9, y: 20 }}
        className="relative w-full max-w-5xl bg-white rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh]"
      >
        {/* Header */}
        <div className="p-6 border-b border-charcoal/5 bg-cream/30 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-charcoal text-gold rounded-lg"><Sparkles className="h-5 w-5" /></div>
            <h2 className="font-serif text-2xl text-charcoal italic">{product ? 'Edit Fragrance' : 'Craft New Scent'}</h2>
          </div>
          <button onClick={onClose} className="p-2 hover:bg-charcoal/5 rounded-full transition-colors"><X className="h-6 w-6 text-charcoal" /></button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="flex-1 overflow-y-auto p-8 bg-warm-white/30">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Left Column */}
            <div className="space-y-8">
              <section className="space-y-6">
                <div className="flex items-center justify-between border-b border-charcoal/5 pb-2">
                  <h3 className="font-sans text-[10px] uppercase tracking-[0.2em] text-charcoal/40 font-bold">Essential Details</h3>
                  
                  {/* Sold Out Switch */}
                  <div className="flex items-center gap-3">
                    <span className={`text-[10px] uppercase tracking-widest font-bold transition-colors ${formData.isSoldOut ? 'text-terracotta' : 'text-charcoal/40'}`}>
                      {formData.isSoldOut ? 'Sold Out' : 'Available'}
                    </span>
                    <button
                      type="button"
                      onClick={() => setFormData(prev => ({ ...prev, isSoldOut: !prev.isSoldOut }))}
                      className={`relative w-10 h-5 rounded-full transition-colors duration-300 ${formData.isSoldOut ? 'bg-terracotta' : 'bg-charcoal/20'}`}
                    >
                      <motion.div 
                        animate={{ x: formData.isSoldOut ? 22 : 2 }}
                        className="absolute top-1 w-3 h-3 bg-white rounded-full shadow-sm"
                      />
                    </button>
                  </div>
                </div>

                <div className="space-y-4">
                  <div className="space-y-1">
                    <label className="text-xs uppercase tracking-widest text-charcoal/60 font-semibold">Fragrance Name</label>
                    <input required value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} className="w-full px-4 py-3 bg-white border border-charcoal/10 rounded-xl outline-none focus:ring-2 focus:ring-sage/20 transition-all" />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <label className="text-xs uppercase tracking-widest text-charcoal/60 font-semibold">Price (₹)</label>
                      <input required type="number" value={formData.price} onChange={e => setFormData({...formData, price: e.target.value})} className="w-full px-4 py-3 bg-white border border-charcoal/10 rounded-xl outline-none focus:ring-2 focus:ring-sage/20 transition-all" />
                    </div>
                    <div className="space-y-1">
                      <label className="text-xs uppercase tracking-widest text-charcoal/60 font-semibold">Sale Price (₹)</label>
                      <input type="number" value={formData.originalPrice} onChange={e => setFormData({...formData, originalPrice: e.target.value})} className="w-full px-4 py-3 bg-white border border-charcoal/10 rounded-xl outline-none focus:ring-2 focus:ring-sage/20 transition-all" />
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <label className="text-xs uppercase tracking-widest text-charcoal/60 font-semibold">Category</label>
                      <select value={formData.category} onChange={e => setFormData({...formData, category: e.target.value})} className="w-full px-4 py-3 bg-white border border-charcoal/10 rounded-xl outline-none transition-all"><option>Floral</option><option>Woody</option><option>Oriental</option><option>Fresh</option></select>
                    </div>
                    <div className="space-y-1">
                      <label className="text-xs uppercase tracking-widest text-charcoal/60 font-semibold">Badge</label>
                      <input value={formData.badge} onChange={e => setFormData({...formData, badge: e.target.value})} className="w-full px-4 py-3 bg-white border border-charcoal/10 rounded-xl outline-none transition-all" placeholder="e.g. Bestseller" />
                    </div>
                  </div>
                </div>
              </section>

              <section className="space-y-6">
                <h3 className="font-sans text-[10px] uppercase tracking-[0.2em] text-charcoal/40 font-bold border-b border-charcoal/5 pb-2">Olfactory Profile</h3>
                <div className="space-y-3">
                  {Object.keys(formData.notes).map((note) => (
                    <div key={note} className="space-y-1">
                      <label className="text-xs uppercase tracking-widest text-charcoal/60 font-semibold capitalize">{note} Notes</label>
                      <input required value={(formData.notes as any)[note]} onChange={e => setFormData({...formData, notes: {...formData.notes, [note]: e.target.value}})} className="w-full px-4 py-3 bg-white border border-charcoal/10 rounded-xl outline-none transition-all" />
                    </div>
                  ))}
                </div>
              </section>
            </div>

            {/* Right Column: Media Reordering */}
            <div className="space-y-8">
              <section className="space-y-6">
                <div className="flex items-center justify-between border-b border-charcoal/5 pb-2">
                  <h3 className="font-sans text-[10px] uppercase tracking-[0.2em] text-charcoal/40 font-bold">Media Content (Drag to Reorder)</h3>
                  <div className="flex gap-4">
                    <button type="button" onClick={() => setMediaPickerConfig({ open: true, type: 'image' })} className="text-[10px] uppercase tracking-widest text-sage font-bold flex items-center gap-1 hover:text-charcoal transition-colors"><Plus className="h-3 w-3" /> Image</button>
                    <button type="button" onClick={() => setMediaPickerConfig({ open: true, type: 'video' })} className="text-[10px] uppercase tracking-widest text-sage font-bold flex items-center gap-1 hover:text-charcoal transition-colors"><Plus className="h-3 w-3" /> Video</button>
                  </div>
                </div>

                <div className="bg-cream/20 rounded-2xl p-4 min-h-[300px] border border-charcoal/5">
                  <Reorder.Group axis="y" values={formData.media} onReorder={handleReorder} className="space-y-3">
                    {formData.media.map((item, index) => (
                      <Reorder.Item 
                        key={item.url} 
                        value={item}
                        className="flex items-center gap-4 bg-white p-3 rounded-xl border border-charcoal/5 shadow-sm active:shadow-lg active:scale-[1.01] transition-all cursor-grab"
                      >
                        <GripVertical className="h-4 w-4 text-charcoal/20 cursor-move" />
                        <div className="w-12 h-16 rounded overflow-hidden bg-cream flex-shrink-0">
                          {item.type === 'image' ? (
                            <img src={item.url} className="w-full h-full object-cover" />
                          ) : (
                            <div className="w-full h-full flex items-center justify-center bg-charcoal text-gold"><Video className="h-4 w-4" /></div>
                          )}
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="text-[10px] uppercase tracking-widest font-bold text-charcoal/40 mb-1">{item.type}</p>
                          <p className="text-xs text-charcoal truncate font-sans">{item.url.split('/').pop()}</p>
                        </div>
                        <button type="button" onClick={() => removeMedia(index)} className="p-2 text-charcoal/20 hover:text-terracotta transition-colors"><Trash2 className="h-4 w-4" /></button>
                      </Reorder.Item>
                    ))}
                  </Reorder.Group>
                  {formData.media.length === 0 && (
                    <div className="h-full flex flex-col items-center justify-center text-charcoal/20 py-20">
                      <ImageIcon className="h-10 w-10 mb-2 opacity-50" />
                      <p className="text-xs uppercase tracking-widest font-medium">No media items selected</p>
                    </div>
                  )}
                </div>
              </section>

              <section className="space-y-4">
                <div className="space-y-1">
                  <label className="text-xs uppercase tracking-widest text-charcoal/60 font-semibold">The Story</label>
                  <textarea required rows={4} value={formData.longDescription} onChange={e => setFormData({...formData, longDescription: e.target.value})} className="w-full px-4 py-3 bg-white border border-charcoal/10 rounded-xl outline-none transition-all resize-none text-sm" />
                </div>
                <div className="space-y-1">
                  <label className="text-xs uppercase tracking-widest text-charcoal/60 font-semibold">Short Pitch</label>
                  <input required value={formData.description} onChange={e => setFormData({...formData, description: e.target.value})} className="w-full px-4 py-3 bg-white border border-charcoal/10 rounded-xl outline-none transition-all text-sm" />
                </div>
              </section>
            </div>
          </div>
        </form>

        {/* Footer */}
        <div className="p-6 border-t border-charcoal/5 flex items-center justify-end gap-3 bg-cream/30">
          <button type="button" onClick={onClose} className="px-6 py-3 text-xs uppercase tracking-widest font-bold text-charcoal/60 hover:text-charcoal transition-colors">Cancel</button>
          <button type="submit" onClick={handleSubmit} disabled={loading} className="px-10 py-3 bg-charcoal text-cream rounded-xl text-xs uppercase tracking-widest font-bold hover:bg-black transition-all flex items-center gap-2 shadow-lg">
            {loading ? <div className="h-4 w-4 border-2 border-cream/30 border-t-cream rounded-full animate-spin" /> : <><Save className="h-4 w-4" /> Save Masterpiece</>}
          </button>
        </div>
      </motion.div>

      {/* Media Picker */}
      <AnimatePresence>
        {mediaPickerConfig.open && (
          <MediaPicker 
            allowedTypes={mediaPickerConfig.type ? [mediaPickerConfig.type] : ['image']}
            onClose={() => setMediaPickerConfig({ open: false, type: null })}
            onSelect={addMedia}
          />
        )}
      </AnimatePresence>
    </div>
  );
}
