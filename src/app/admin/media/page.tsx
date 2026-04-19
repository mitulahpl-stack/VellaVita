"use client";
import { useState, useEffect, useRef } from 'react';
import { 
  Upload, 
  File, 
  Image as ImageIcon, 
  Video, 
  FileText, 
  Trash2, 
  Copy, 
  Check,
  Search,
  Grid,
  List
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function AdminMedia() {
  const [media, setMedia] = useState([]);
  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [copiedId, setCopiedId] = useState(null);
  const fileInputRef = useRef(null);

  const fetchMedia = async () => {
    try {
      const res = await fetch('/api/media');
      const data = await res.json();
      if (data.success) {
        setMedia(data.data);
      }
    } catch (error) {
      console.error('Failed to fetch media:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMedia();
  }, []);

  const handleUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;

    setUploading(true);
    const formData = new FormData();
    formData.append('file', files[0]);

    try {
      const res = await fetch('/api/media', {
        method: 'POST',
        body: formData,
      });
      const data = await res.json();
      if (data.success) {
        fetchMedia();
      }
    } catch (error) {
      console.error('Upload failed:', error);
    } finally {
      setUploading(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to delete this file?')) return;
    
    try {
      const res = await fetch(`/api/media/${id}`, { method: 'DELETE' });
      if (res.ok) {
        fetchMedia();
      }
    } catch (error) {
      console.error('Delete failed:', error);
    }
  };

  const copyToClipboard = (url: string, id: string) => {
    const fullUrl = `${window.location.origin}${url}`;
    navigator.clipboard.writeText(fullUrl);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const getFileIcon = (type: string) => {
    if (type.startsWith('image/')) return ImageIcon;
    if (type.startsWith('video/')) return Video;
    if (type === 'application/pdf') return FileText;
    return File;
  };

  const filteredMedia = media.filter((m: any) => 
    m.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-10 pb-20">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h1 className="font-serif text-4xl text-charcoal mb-2">Media Library</h1>
          <p className="font-sans text-charcoal/50 text-sm tracking-wide">Upload and manage assets for your fragrances.</p>
        </div>
        
        <div className="flex items-center gap-4">
          <input 
            type="file" 
            ref={fileInputRef} 
            onChange={handleUpload} 
            className="hidden" 
          />
          <button 
            onClick={() => fileInputRef.current?.click()}
            disabled={uploading}
            className="bg-charcoal text-cream px-6 py-3 rounded-xl font-sans text-xs uppercase tracking-widest font-bold hover:bg-black transition-all flex items-center gap-2 shadow-lg disabled:opacity-50"
          >
            {uploading ? (
              <div className="h-4 w-4 border-2 border-cream/30 border-t-cream rounded-full animate-spin" />
            ) : (
              <Upload className="h-4 w-4 text-gold" />
            )}
            Upload Asset
          </button>
        </div>
      </div>

      {/* Toolbar */}
      <div className="flex flex-col md:flex-row gap-4 items-center bg-white p-4 rounded-xl border border-charcoal/5 shadow-sm">
        <div className="relative flex-1 w-full">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-charcoal/30" />
          <input 
            type="text"
            placeholder="Search assets by name..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-12 pr-4 py-3 bg-cream/30 border border-charcoal/5 rounded-lg focus:outline-none focus:ring-2 focus:ring-sage/20 transition-all font-sans text-sm"
          />
        </div>
      </div>

      {/* Media Grid */}
      {loading ? (
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-6">
          {[...Array(12)].map((_, i) => (
            <div key={i} className="aspect-square bg-white rounded-2xl animate-pulse border border-charcoal/5" />
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-6">
          <AnimatePresence>
            {filteredMedia.map((m: any, index) => {
              const IconComp = getFileIcon(m.type);
              const isImage = m.type.startsWith('image/');
              
              return (
                <motion.div
                  key={m._id}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: index * 0.03 }}
                  className="group relative aspect-square bg-white rounded-2xl border border-charcoal/5 shadow-sm hover:shadow-xl transition-all overflow-hidden"
                >
                  {isImage ? (
                    <img 
                      src={m.url} 
                      alt={m.name} 
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                  ) : (
                    <div className="w-full h-full flex flex-col items-center justify-center bg-cream/30 text-charcoal/20">
                      <IconComp className="h-12 w-12 mb-2" />
                      <span className="text-[10px] uppercase tracking-widest font-bold">{m.type.split('/')[1] || 'FILE'}</span>
                    </div>
                  )}

                  {/* Overlay */}
                  <div className="absolute inset-0 bg-charcoal/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-between p-4">
                    <div className="flex justify-end gap-2">
                      <button 
                        onClick={() => handleDelete(m._id)}
                        className="p-2 bg-white/10 hover:bg-terracotta text-white rounded-lg transition-colors backdrop-blur-md"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>

                    <div className="space-y-2">
                      <p className="text-white text-[10px] truncate font-sans uppercase tracking-widest font-bold">
                        {m.name}
                      </p>
                      <button 
                        onClick={() => copyToClipboard(m.url, m._id)}
                        className="w-full py-2 bg-white text-charcoal rounded-lg text-[10px] uppercase tracking-widest font-bold flex items-center justify-center gap-2 hover:bg-gold transition-colors"
                      >
                        {copiedId === m._id ? (
                          <><Check className="h-3 w-3" /> Copied</>
                        ) : (
                          <><Copy className="h-3 w-3" /> Copy Link</>
                        )}
                      </button>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>
      )}

      {!loading && filteredMedia.length === 0 && (
        <div className="text-center py-20 bg-white rounded-3xl border border-dashed border-charcoal/10">
          <ImageIcon className="h-12 w-12 text-charcoal/10 mx-auto mb-4" />
          <h3 className="font-serif text-xl text-charcoal italic">No assets found</h3>
          <p className="text-charcoal/40 text-sm font-sans mt-2">Upload your first image, video or document to the library.</p>
        </div>
      )}
    </div>
  );
}
