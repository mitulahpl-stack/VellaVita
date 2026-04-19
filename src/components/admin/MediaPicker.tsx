"use client";
import { useState, useEffect } from 'react';
import { X, Search, Image as ImageIcon, Video, File, Check, Loader2 } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface MediaPickerProps {
  onSelect: (url: string) => void;
  onClose: () => void;
  allowedTypes?: string[]; // e.g. ['image', 'video']
}

export function MediaPicker({ onSelect, onClose, allowedTypes = ['image'] }: MediaPickerProps) {
  const [media, setMedia] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedUrl, setSelectedUrl] = useState<string | null>(null);

  useEffect(() => {
    const fetchMedia = async () => {
      try {
        const res = await fetch('/api/media');
        const data = await res.json();
        if (data.success) {
          // Flexible filtering: matches 'image/' or 'image'
          setMedia(data.data.filter((m: any) => 
            allowedTypes.some(type => m.type.startsWith(type))
          ));
        }
      } catch (error) {
        console.error('Failed to fetch media:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchMedia();
  }, [allowedTypes]);

  const getFileIcon = (type: string) => {
    if (type.startsWith('image/')) return ImageIcon;
    if (type.startsWith('video/')) return Video;
    return File;
  };

  const filteredMedia = media.filter((m: any) => 
    m.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="fixed inset-0 z-[70] flex items-center justify-center p-4 md:p-10">
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose} className="absolute inset-0 bg-charcoal/60 backdrop-blur-md" />
      
      <motion.div 
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 20 }}
        className="relative w-full max-w-5xl bg-white rounded-3xl shadow-2xl overflow-hidden flex flex-col h-full max-h-[85vh]"
      >
        <div className="p-6 border-b border-charcoal/5 flex items-center justify-between bg-cream/30">
          <div>
            <h2 className="font-serif text-2xl text-charcoal italic">Select Asset</h2>
            <p className="text-xs text-charcoal/40 font-sans uppercase tracking-widest mt-1">
              Browsing: {allowedTypes.join(', ')}
            </p>
          </div>
          <button onClick={onClose} className="p-2 hover:bg-charcoal/5 rounded-full transition-colors"><X className="h-6 w-6 text-charcoal" /></button>
        </div>

        <div className="p-4 border-b border-charcoal/5 bg-warm-white/50">
          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-charcoal/30" />
            <input 
              type="text"
              placeholder="Search assets..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-12 pr-4 py-3 bg-white border border-charcoal/10 rounded-xl focus:outline-none focus:ring-2 focus:ring-sage/20 transition-all font-sans text-sm"
            />
          </div>
        </div>

        <div className="flex-1 overflow-y-auto p-6 bg-warm-white/20">
          {loading ? (
            <div className="h-full flex flex-col items-center justify-center text-charcoal/20">
              <Loader2 className="h-10 w-10 animate-spin mb-4" />
              <p className="font-sans text-xs uppercase tracking-[0.2em]">Accessing Vault...</p>
            </div>
          ) : filteredMedia.length > 0 ? (
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
              {filteredMedia.map((m: any) => {
                const IconComp = getFileIcon(m.type);
                const isImage = m.type.startsWith('image/');
                const isVideo = m.type.startsWith('video/');

                return (
                  <button
                    key={m._id}
                    onClick={() => setSelectedUrl(m.url)}
                    className={`group relative aspect-square rounded-xl overflow-hidden border-2 transition-all ${
                      selectedUrl === m.url ? 'border-sage ring-4 ring-sage/10' : 'border-transparent hover:border-charcoal/10'
                    }`}
                  >
                    {isImage ? (
                      <img src={m.url} alt={m.name} className="w-full h-full object-cover" />
                    ) : isVideo ? (
                      <div className="w-full h-full bg-charcoal flex items-center justify-center text-gold">
                        <Video className="h-10 w-10" />
                      </div>
                    ) : (
                      <div className="w-full h-full flex flex-col items-center justify-center bg-cream/30 text-charcoal/20">
                        <IconComp className="h-10 w-10 mb-2" />
                        <span className="text-[10px] uppercase tracking-widest font-bold">{m.type.split('/')[1] || 'FILE'}</span>
                      </div>
                    )}
                    {selectedUrl === m.url && (
                      <div className="absolute inset-0 bg-sage/20 flex items-center justify-center">
                        <div className="bg-sage text-white p-2 rounded-full shadow-lg"><Check className="h-5 w-5" /></div>
                      </div>
                    )}
                    <div className="absolute bottom-0 left-0 right-0 p-2 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity">
                      <p className="text-[10px] text-white truncate font-sans uppercase tracking-widest">{m.name}</p>
                    </div>
                  </button>
                );
              })}
            </div>
          ) : (
            <div className="h-full flex flex-col items-center justify-center text-charcoal/10">
              <File className="h-16 w-16 mb-4" />
              <p className="font-serif text-xl italic">No {allowedTypes.join('/')} assets found</p>
            </div>
          )}
        </div>

        <div className="p-6 border-t border-charcoal/5 flex items-center justify-end gap-4 bg-cream/30">
          <button onClick={onClose} className="px-6 py-2 font-sans text-xs uppercase tracking-widest font-bold text-charcoal/60 hover:text-charcoal transition-colors">Cancel</button>
          <button 
            disabled={!selectedUrl}
            onClick={() => {
              if (selectedUrl) {
                onSelect(selectedUrl);
                onClose();
              }
            }}
            className="px-10 py-3 bg-charcoal text-cream rounded-xl font-sans text-xs uppercase tracking-widest font-bold hover:bg-black transition-all flex items-center gap-2 disabled:opacity-30 shadow-lg"
          >
            Insert Asset
          </button>
        </div>
      </motion.div>
    </div>
  );
}
