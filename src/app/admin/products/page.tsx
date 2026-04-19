"use client";
import { useState, useEffect } from 'react';
import { 
  Plus, 
  Search, 
  MoreVertical, 
  Edit2, 
  Trash2, 
  ExternalLink,
  Filter,
  Package,
  Play
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { ProductForm } from '@/src/components/admin/ProductForm';

export default function AdminProducts() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');

  const fetchProducts = async () => {
    try {
      const res = await fetch('/api/products');
      const data = await res.json();
      if (data.success) {
        setProducts(data.data);
      }
    } catch (error) {
      console.error('Failed to fetch products:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to discontinue this fragrance?')) return;
    
    try {
      const res = await fetch(`/api/products/${id}`, { method: 'DELETE' });
      if (res.ok) {
        fetchProducts();
      }
    } catch (error) {
      console.error('Failed to delete product:', error);
    }
  };

  const filteredProducts = products.filter((p: any) => 
    p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    (p.category && p.category.toLowerCase().includes(searchTerm.toLowerCase()))
  );

  return (
    <div className="space-y-10">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h1 className="font-serif text-4xl text-charcoal mb-2">Vault Inventory</h1>
          <p className="font-sans text-charcoal/50 text-sm tracking-wide">Manage the ZYOVEL collection of fine fragrances.</p>
        </div>
        <button 
          onClick={() => {
            setEditingProduct(null);
            setIsFormOpen(true);
          }}
          className="bg-charcoal text-cream px-6 py-3 rounded-xl font-sans text-xs uppercase tracking-widest font-bold hover:bg-black transition-all flex items-center gap-2 shadow-lg active:scale-[0.98]"
        >
          <Plus className="h-4 w-4 text-gold" />
          Add New Scent
        </button>
      </div>

      {/* Toolbar */}
      <div className="flex flex-col md:flex-row gap-4 items-center bg-white p-4 rounded-xl border border-charcoal/5 shadow-sm">
        <div className="relative flex-1 w-full">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-charcoal/30" />
          <input 
            type="text"
            placeholder="Search our collection..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-12 pr-4 py-3 bg-cream/30 border border-charcoal/5 rounded-lg focus:outline-none focus:ring-2 focus:ring-sage/20 transition-all font-sans text-sm"
          />
        </div>
        <div className="flex gap-2 w-full md:w-auto">
          <button className="flex items-center gap-2 px-4 py-3 bg-white border border-charcoal/10 rounded-lg font-sans text-xs uppercase tracking-widest font-bold text-charcoal/60 hover:text-charcoal transition-all">
            <Filter className="h-4 w-4" />
            Category
          </button>
        </div>
      </div>

      {/* Grid */}
      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {[...Array(6)].map((_, i) => (
            <div key={i} className="bg-white rounded-2xl h-[400px] animate-pulse border border-charcoal/5" />
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProducts.map((product: any, index) => {
            // Updated image logic to handle unified media array
            const firstImage = product.media?.find((m: any) => m.type === 'image')?.url || product.image;
            const firstVideo = product.media?.find((m: any) => m.type === 'video')?.url;

            return (
              <motion.div
                key={product._id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
                className="bg-white rounded-2xl border border-charcoal/5 shadow-sm hover:shadow-xl transition-all overflow-hidden group"
              >
                <div className="relative aspect-[4/5] overflow-hidden bg-cream">
                  {firstImage ? (
                    <img 
                      src={firstImage} 
                      alt={product.name} 
                      className={`w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ${product.isSoldOut ? 'grayscale' : ''}`}
                    />
                  ) : firstVideo ? (
                    <div className="w-full h-full bg-charcoal/5 flex items-center justify-center">
                      <Play className="h-10 w-10 text-charcoal/20" />
                    </div>
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-charcoal/10">
                      <Package className="h-12 w-12" />
                    </div>
                  )}

                  <div className="absolute inset-0 bg-charcoal/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-3">
                    <button 
                      onClick={() => {
                        setEditingProduct(product);
                        setIsFormOpen(true);
                      }}
                      className="p-3 bg-cream text-charcoal rounded-full hover:bg-gold transition-colors shadow-lg"
                    >
                      <Edit2 className="h-5 w-5" />
                    </button>
                    <button 
                      onClick={() => handleDelete(product._id)}
                      className="p-3 bg-cream text-terracotta rounded-full hover:bg-terracotta hover:text-white transition-colors shadow-lg"
                    >
                      <Trash2 className="h-5 w-5" />
                    </button>
                  </div>
                  
                  <div className="absolute top-4 left-4 flex gap-2">
                    {product.isSoldOut && (
                      <div className="bg-terracotta text-white px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest">
                        Sold Out
                      </div>
                    )}
                    {product.badge && (
                      <div className="bg-charcoal text-gold px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest">
                        {product.badge}
                      </div>
                    )}
                  </div>
                </div>

                <div className="p-6">
                  <div className="flex justify-between items-start mb-2">
                    <span className="text-[10px] uppercase tracking-[0.2em] text-sage font-bold">{product.category}</span>
                    <span className="text-sm font-bold text-charcoal">₹{product.price.toLocaleString()}</span>
                  </div>
                  <h3 className="font-serif text-xl text-charcoal mb-2">{product.name}</h3>
                  <p className="text-xs text-charcoal/60 font-sans line-clamp-2 leading-relaxed">
                    {product.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      )}

      {/* Empty State */}
      {!loading && filteredProducts.length === 0 && (
        <div className="text-center py-20 bg-white rounded-2xl border border-dashed border-charcoal/20">
          <div className="inline-flex p-6 bg-cream rounded-full mb-6">
            <Package className="h-10 w-10 text-charcoal/20" />
          </div>
          <h3 className="font-serif text-2xl text-charcoal mb-2">No fragrances found</h3>
          <p className="font-sans text-charcoal/40 text-sm max-w-xs mx-auto">
            Try adjusting your search or add a new creation to the vault.
          </p>
        </div>
      )}

      {/* Form Modal */}
      <AnimatePresence>
        {isFormOpen && (
          <ProductForm 
            product={editingProduct} 
            onClose={() => setIsFormOpen(false)} 
            onSuccess={fetchProducts}
          />
        )}
      </AnimatePresence>
    </div>
  );
}
