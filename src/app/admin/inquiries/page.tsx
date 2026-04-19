"use client";
import { useState, useEffect } from 'react';
import { 
  MessageSquare, 
  Search, 
  Trash2, 
  Mail, 
  Calendar, 
  CheckCircle2, 
  Clock, 
  X,
  User,
  ExternalLink,
  Archive,
  Loader2
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function InquiriesPage() {
  const [inquiries, setInquiries] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedInquiry, setSelectedInquiry] = useState<any>(null);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    fetchInquiries();
  }, []);

  const fetchInquiries = async () => {
    try {
      const res = await fetch('/api/inquiries');
      const data = await res.json();
      if (data.success) setInquiries(data.data);
    } catch (error) {
      console.error('Failed to fetch inquiries:', error);
    } finally {
      setLoading(false);
    }
  };

  const updateStatus = async (id: string, status: string) => {
    try {
      await fetch(`/api/inquiries/${id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status }),
      });
      fetchInquiries();
      if (selectedInquiry?._id === id) {
        setSelectedInquiry({ ...selectedInquiry, status });
      }
    } catch (error) {
      console.error('Failed to update status:', error);
    }
  };

  const deleteInquiry = async (id: string) => {
    if (!confirm('Are you sure you want to permanently delete this message?')) return;
    try {
      await fetch(`/api/inquiries/${id}`, { method: 'DELETE' });
      fetchInquiries();
      if (selectedInquiry?._id === id) setSelectedInquiry(null);
    } catch (error) {
      console.error('Failed to delete:', error);
    }
  };

  const filteredInquiries = inquiries.filter((i: any) => 
    i.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    i.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
    i.subject.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="p-8 md:p-12 bg-warm-white min-h-screen">
      <div className="max-w-7xl mx-auto">
        <div className="mb-12">
          <h1 className="font-serif text-4xl text-charcoal italic">The Concierge Desk</h1>
          <p className="text-[10px] uppercase tracking-[0.2em] text-charcoal/40 font-bold mt-2">Manage customer inquiries and digital correspondence</p>
        </div>

        {/* Toolbar */}
        <div className="flex flex-col md:flex-row gap-4 items-center bg-white p-4 rounded-2xl border border-charcoal/5 shadow-sm mb-8">
          <div className="relative flex-1 w-full">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-charcoal/30" />
            <input 
              type="text"
              placeholder="Search by name, email or subject..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-12 pr-4 py-3 bg-cream/30 border border-charcoal/5 rounded-xl focus:outline-none focus:ring-2 focus:ring-sage/20 transition-all font-sans text-sm"
            />
          </div>
        </div>

        {loading ? (
          <div className="h-64 flex flex-col items-center justify-center text-charcoal/20">
            <Loader2 className="h-10 w-10 animate-spin mb-4" />
            <p className="font-sans text-[10px] uppercase tracking-widest font-bold">Accessing Transcripts...</p>
          </div>
        ) : filteredInquiries.length > 0 ? (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {filteredInquiries.map((inquiry: any) => (
              <motion.div 
                layout
                key={inquiry._id}
                onClick={() => {
                  setSelectedInquiry(inquiry);
                  if (inquiry.status === 'new') updateStatus(inquiry._id, 'read');
                }}
                className={`group cursor-pointer p-6 rounded-3xl border transition-all ${inquiry.status === 'new' ? 'bg-white border-sage/30 shadow-md ring-1 ring-sage/20' : 'bg-white/50 border-charcoal/5'}`}
              >
                <div className="flex justify-between items-start mb-4">
                  <div className="flex items-center gap-3">
                    <div className="h-12 w-12 rounded-2xl bg-cream flex items-center justify-center text-charcoal/40">
                      <User className="h-6 w-6" />
                    </div>
                    <div>
                      <h3 className="font-sans font-bold text-charcoal text-sm">{inquiry.name}</h3>
                      <p className="text-xs text-charcoal/40 font-sans">{inquiry.email}</p>
                    </div>
                  </div>
                  {inquiry.status === 'new' && (
                    <span className="px-2 py-1 bg-sage text-white text-[8px] uppercase font-black rounded-full tracking-tighter">New</span>
                  )}
                </div>

                <div className="space-y-2">
                  <span className="text-[10px] uppercase tracking-widest font-bold text-sage">{inquiry.subject || 'General Inquiry'}</span>
                  <p className="font-serif text-lg italic text-charcoal/80 line-clamp-2">"{inquiry.message}"</p>
                </div>

                <div className="flex items-center justify-between mt-6 pt-4 border-t border-charcoal/5">
                  <div className="flex items-center gap-1.5 text-[9px] uppercase tracking-widest font-bold text-charcoal/20">
                    <Calendar className="h-3 w-3" /> {new Date(inquiry.createdAt).toLocaleDateString()}
                  </div>
                  <div className="flex gap-2">
                    <button onClick={(e) => { e.stopPropagation(); updateStatus(inquiry._id, 'archived'); }} className="p-2 text-charcoal/10 hover:text-charcoal/40 transition-colors"><Archive className="h-4 w-4" /></button>
                    <button onClick={(e) => { e.stopPropagation(); deleteInquiry(inquiry._id); }} className="p-2 text-charcoal/10 hover:text-terracotta transition-colors"><Trash2 className="h-4 w-4" /></button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        ) : (
          <div className="h-64 flex flex-col items-center justify-center text-charcoal/10 border-2 border-dashed border-charcoal/5 rounded-3xl">
            <MessageSquare className="h-16 w-16 mb-4 opacity-5" />
            <p className="font-serif text-xl italic text-charcoal/40">Digital silence is golden</p>
          </div>
        )}
      </div>

      {/* Inquiry Detail Modal */}
      <AnimatePresence>
        {selectedInquiry && (
          <div className="fixed inset-0 z-[60] flex items-center justify-center p-4">
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setSelectedInquiry(null)} className="absolute inset-0 bg-charcoal/40 backdrop-blur-sm" />
            <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.95 }} className="relative w-full max-w-2xl bg-white rounded-3xl shadow-2xl overflow-hidden">
              <div className="p-8 border-b border-charcoal/5 flex justify-between items-center bg-cream/30">
                <div className="flex items-center gap-4">
                  <div className="h-14 w-14 rounded-2xl bg-white flex items-center justify-center text-sage shadow-sm">
                    <Mail className="h-6 w-6" />
                  </div>
                  <div>
                    <h2 className="font-serif text-2xl text-charcoal italic">{selectedInquiry.name}</h2>
                    <p className="font-sans text-xs text-charcoal/40">{selectedInquiry.email}</p>
                  </div>
                </div>
                <button onClick={() => setSelectedInquiry(null)} className="p-2 hover:bg-charcoal/10 rounded-full transition-colors"><X className="h-6 w-6 text-charcoal/30" /></button>
              </div>

              <div className="p-8 space-y-8">
                <div>
                  <span className="text-[10px] uppercase tracking-widest font-bold text-charcoal/40 block mb-2">Inquiry Subject</span>
                  <div className="bg-warm-white px-4 py-2 rounded-lg border border-charcoal/5 inline-block text-xs font-bold uppercase tracking-widest text-sage">
                    {selectedInquiry.subject}
                  </div>
                </div>

                <div>
                  <span className="text-[10px] uppercase tracking-widest font-bold text-charcoal/40 block mb-4">The Transcript</span>
                  <div className="bg-cream/20 p-8 rounded-2xl border border-charcoal/5">
                    <p className="font-serif text-2xl text-charcoal leading-relaxed">"{selectedInquiry.message}"</p>
                  </div>
                </div>

                <div className="flex items-center justify-between pt-4">
                  <div className="flex gap-4">
                    <a href={`mailto:${selectedInquiry.email}?subject=Re: ${selectedInquiry.subject}`} className="px-6 py-3 bg-charcoal text-cream rounded-xl text-[10px] uppercase tracking-widest font-bold hover:bg-black transition-all flex items-center gap-2">
                      <Mail className="h-4 w-4" /> Reply via Email
                    </a>
                    {selectedInquiry.status !== 'archived' && (
                      <button 
                        onClick={() => updateStatus(selectedInquiry._id, 'archived')}
                        className="px-6 py-3 bg-warm-white border border-charcoal/10 rounded-xl text-[10px] uppercase tracking-widest font-bold text-charcoal/40 hover:text-charcoal transition-all flex items-center gap-2"
                      >
                        <Archive className="h-4 w-4" /> Archive Message
                      </button>
                    )}
                  </div>
                  <button onClick={() => deleteInquiry(selectedInquiry._id)} className="text-[10px] uppercase tracking-widest font-bold text-terracotta/40 hover:text-terracotta">Discard Permanently</button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
