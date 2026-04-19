"use client";
import { useState, useEffect } from 'react';
import { Plus, Trash2, Ticket, Check, X, Calendar, Hash, Percent, Loader2 } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function CouponsPage() {
  const [coupons, setCoupons] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [formData, setFormData] = useState({
    code: '',
    type: 'percentage',
    value: '',
    expiryDate: '',
    usageLimit: '',
  });

  useEffect(() => {
    fetchCoupons();
  }, []);

  const fetchCoupons = async () => {
    try {
      const res = await fetch('/api/coupons');
      const data = await res.json();
      if (data.success) setCoupons(data.data);
    } catch (error) {
      console.error('Failed to fetch coupons:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await fetch('/api/coupons', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...formData,
          value: parseFloat(formData.value),
          usageLimit: formData.usageLimit ? parseInt(formData.usageLimit) : undefined,
          expiryDate: formData.expiryDate || undefined,
        }),
      });
      const data = await res.json();
      if (data.success) {
        setIsModalOpen(false);
        setFormData({ code: '', type: 'percentage', value: '', expiryDate: '', usageLimit: '' });
        fetchCoupons();
      } else {
        alert(data.error);
      }
    } catch (error) {
      console.error('Failed to create coupon:', error);
    }
  };

  const toggleStatus = async (id: string, currentStatus: boolean) => {
    try {
      await fetch(`/api/coupons/${id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ isActive: !currentStatus }),
      });
      fetchCoupons();
    } catch (error) {
      console.error('Failed to toggle status:', error);
    }
  };

  const deleteCoupon = async (id: string) => {
    if (!confirm('Are you sure you want to delete this coupon?')) return;
    try {
      await fetch(`/api/coupons/${id}`, { method: 'DELETE' });
      fetchCoupons();
    } catch (error) {
      console.error('Failed to delete coupon:', error);
    }
  };

  return (
    <div className="p-8 md:p-12 bg-warm-white min-h-screen">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-12">
          <div>
            <h1 className="font-serif text-4xl text-charcoal italic">Gift Vouchers</h1>
            <p className="text-[10px] uppercase tracking-[0.2em] text-charcoal/40 font-bold mt-2">Manage discount codes and promotional offers</p>
          </div>
          <button 
            onClick={() => setIsModalOpen(true)}
            className="flex items-center justify-center gap-2 px-6 py-3 bg-charcoal text-cream rounded-xl font-sans text-xs uppercase tracking-widest font-bold hover:bg-black transition-all shadow-lg hover:shadow-xl hover:-translate-y-0.5"
          >
            <Plus className="h-4 w-4" /> Create Coupon
          </button>
        </div>

        {/* List */}
        {loading ? (
          <div className="h-64 flex flex-col items-center justify-center text-charcoal/20">
            <Loader2 className="h-10 w-10 animate-spin mb-4" />
            <p className="font-sans text-[10px] uppercase tracking-widest font-bold">Retrieving Assets...</p>
          </div>
        ) : coupons.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {coupons.map((coupon: any) => (
              <motion.div 
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                key={coupon._id}
                className="bg-white rounded-2xl p-6 border border-charcoal/5 shadow-sm hover:shadow-md transition-shadow relative overflow-hidden group"
              >
                <div className="flex items-start justify-between relative z-10">
                  <div className="flex items-center gap-3">
                    <div className="p-3 bg-cream rounded-xl text-sage">
                      <Ticket className="h-5 w-5" />
                    </div>
                    <div>
                      <h3 className="font-sans font-bold text-lg tracking-tight text-charcoal">{coupon.code}</h3>
                      <p className="text-[10px] uppercase tracking-widest text-charcoal/40 font-bold">
                        {coupon.type === 'percentage' ? `${coupon.value}% OFF` : `₹${coupon.value} OFF`}
                      </p>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <button 
                      onClick={() => toggleStatus(coupon._id, coupon.isActive)}
                      className={`p-2 rounded-lg transition-colors ${coupon.isActive ? 'bg-sage/10 text-sage hover:bg-sage/20' : 'bg-charcoal/5 text-charcoal/40 hover:bg-charcoal/10'}`}
                      title={coupon.isActive ? 'Deactivate' : 'Activate'}
                    >
                      {coupon.isActive ? <Check className="h-4 w-4" /> : <X className="h-4 w-4" />}
                    </button>
                    <button 
                      onClick={() => deleteCoupon(coupon._id)}
                      className="p-2 bg-terracotta/10 text-terracotta rounded-lg hover:bg-terracotta/20 transition-colors"
                      title="Delete"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </div>

                <div className="mt-8 grid grid-cols-2 gap-4 relative z-10">
                  <div className="flex items-center gap-2 text-charcoal/60">
                    <Calendar className="h-3.5 w-3.5" />
                    <span className="text-[10px] uppercase tracking-widest font-bold">
                      {coupon.expiryDate ? new Date(coupon.expiryDate).toLocaleDateString() : 'No Expiry'}
                    </span>
                  </div>
                  <div className="flex items-center gap-2 text-charcoal/60">
                    <Hash className="h-3.5 w-3.5" />
                    <span className="text-[10px] uppercase tracking-widest font-bold">
                      {coupon.usageCount} / {coupon.usageLimit || '∞'} Used
                    </span>
                  </div>
                </div>

                {/* Status Badge */}
                <div className={`mt-4 pt-4 border-t border-charcoal/5 flex justify-between items-center relative z-10 font-sans text-[10px] uppercase tracking-widest font-bold`}>
                  <span className={coupon.isActive ? 'text-sage' : 'text-charcoal/30'}>
                    {coupon.isActive ? 'Active' : 'Inactive'}
                  </span>
                  {coupon.expiryDate && new Date(coupon.expiryDate) < new Date() && (
                    <span className="text-terracotta">Expired</span>
                  )}
                </div>

                {/* Decorative Pattern */}
                <div className="absolute top-0 right-0 -mr-8 -mt-8 w-24 h-24 bg-cream/30 rounded-full blur-2xl group-hover:bg-sage/10 transition-colors" />
              </motion.div>
            ))}
          </div>
        ) : (
          <div className="h-64 flex flex-col items-center justify-center text-charcoal/10 border-2 border-dashed border-charcoal/5 rounded-3xl">
            <Ticket className="h-16 w-16 mb-4 opacity-5" />
            <p className="font-serif text-xl italic text-charcoal/40">No discount codes crafted yet</p>
          </div>
        )}
      </div>

      {/* Create Modal */}
      <AnimatePresence>
        {isModalOpen && (
          <div className="fixed inset-0 z-[60] flex items-center justify-center p-4">
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setIsModalOpen(false)} className="absolute inset-0 bg-charcoal/40 backdrop-blur-sm" />
            <motion.div initial={{ opacity: 0, scale: 0.9, y: 20 }} animate={{ opacity: 1, scale: 1, y: 0 }} exit={{ opacity: 0, scale: 0.9, y: 20 }} className="relative w-full max-w-lg bg-white rounded-2xl shadow-2xl overflow-hidden p-8">
              <h2 className="font-serif text-2xl text-charcoal italic mb-8">Craft New Voucher</h2>
              
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="space-y-2">
                  <label className="text-[10px] uppercase tracking-widest text-charcoal/40 font-bold">Coupon Code</label>
                  <input required value={formData.code} onChange={e => setFormData({...formData, code: e.target.value.toUpperCase()})} className="w-full px-4 py-3 bg-warm-white/30 border border-charcoal/10 rounded-xl outline-none focus:ring-2 focus:ring-sage/20 transition-all font-sans uppercase placeholder:lowercase" placeholder="e.g. SUMMER25" />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-[10px] uppercase tracking-widest text-charcoal/40 font-bold">Type</label>
                    <select value={formData.type} onChange={e => setFormData({...formData, type: e.target.value})} className="w-full px-4 py-3 bg-warm-white/30 border border-charcoal/10 rounded-xl outline-none font-sans">
                      <option value="percentage">Percentage (%)</option>
                      <option value="fixed">Fixed Amount (₹)</option>
                    </select>
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] uppercase tracking-widest text-charcoal/40 font-bold">Value</label>
                    <input required type="number" value={formData.value} onChange={e => setFormData({...formData, value: e.target.value})} className="w-full px-4 py-3 bg-warm-white/30 border border-charcoal/10 rounded-xl outline-none font-sans" placeholder="10" />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-[10px] uppercase tracking-widest text-charcoal/40 font-bold">Expiry Date</label>
                    <input type="date" value={formData.expiryDate} onChange={e => setFormData({...formData, expiryDate: e.target.value})} className="w-full px-4 py-3 bg-warm-white/30 border border-charcoal/10 rounded-xl outline-none font-sans" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] uppercase tracking-widest text-charcoal/40 font-bold">Usage Limit</label>
                    <input type="number" value={formData.usageLimit} onChange={e => setFormData({...formData, usageLimit: e.target.value})} className="w-full px-4 py-3 bg-warm-white/30 border border-charcoal/10 rounded-xl outline-none font-sans" placeholder="Unlimited" />
                  </div>
                </div>

                <div className="flex gap-4 pt-4">
                  <button type="button" onClick={() => setIsModalOpen(false)} className="flex-1 py-4 text-[10px] uppercase tracking-widest font-bold text-charcoal/40 hover:text-charcoal transition-colors">Discard</button>
                  <button type="submit" className="flex-1 py-4 bg-charcoal text-cream rounded-xl text-[10px] uppercase tracking-widest font-bold hover:bg-black transition-all shadow-lg hover:shadow-xl">Seal Voucher</button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
