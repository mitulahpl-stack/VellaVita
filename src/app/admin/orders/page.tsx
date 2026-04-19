"use client";
import { useState, useEffect } from 'react';
import { 
  ShoppingBag, 
  Search, 
  Filter, 
  Eye, 
  Truck, 
  CheckCircle2, 
  Clock, 
  XCircle,
  MoreVertical,
  Mail,
  MapPin,
  Calendar,
  Loader2
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function OrdersPage() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedOrder, setSelectedOrder] = useState<any>(null);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    fetchOrders();
  }, []);

  const fetchOrders = async () => {
    try {
      const res = await fetch('/api/orders');
      const data = await res.json();
      if (data.success) setOrders(data.data);
    } catch (error) {
      console.error('Failed to fetch orders:', error);
    } finally {
      setLoading(false);
    }
  };

  const updateOrderStatus = async (id: string, status: string) => {
    try {
      await fetch(`/api/orders/${id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status }),
      });
      fetchOrders();
      if (selectedOrder?._id === id) {
        setSelectedOrder({ ...selectedOrder, status });
      }
    } catch (error) {
      console.error('Failed to update status:', error);
    }
  };

  const statusColors: any = {
    pending: 'bg-gold/10 text-gold border-gold/20',
    processing: 'bg-sage/10 text-sage border-sage/20',
    shipped: 'bg-charcoal/10 text-charcoal border-charcoal/20',
    delivered: 'bg-sage text-white border-sage',
    cancelled: 'bg-terracotta/10 text-terracotta border-terracotta/20',
  };

  const filteredOrders = orders.filter((o: any) => 
    o.orderNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
    o.customer.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    o.customer.email.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="p-8 md:p-12 bg-warm-white min-h-screen">
      <div className="max-w-7xl mx-auto">
        <div className="mb-12">
          <h1 className="font-serif text-4xl text-charcoal italic">Order Registry</h1>
          <p className="text-[10px] uppercase tracking-[0.2em] text-charcoal/40 font-bold mt-2">Manage fragrance acquisitions and fulfillment</p>
        </div>

        {/* Toolbar */}
        <div className="flex flex-col md:flex-row gap-4 items-center bg-white p-4 rounded-2xl border border-charcoal/5 shadow-sm mb-8">
          <div className="relative flex-1 w-full">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-charcoal/30" />
            <input 
              type="text"
              placeholder="Search by Order #, Name or Email..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-12 pr-4 py-3 bg-cream/30 border border-charcoal/5 rounded-xl focus:outline-none focus:ring-2 focus:ring-sage/20 transition-all font-sans text-sm"
            />
          </div>
        </div>

        {loading ? (
          <div className="h-64 flex flex-col items-center justify-center text-charcoal/20">
            <Loader2 className="h-10 w-10 animate-spin mb-4" />
            <p className="font-sans text-[10px] uppercase tracking-widest font-bold">Accessing the Registry...</p>
          </div>
        ) : filteredOrders.length > 0 ? (
          <div className="bg-white rounded-3xl border border-charcoal/5 shadow-sm overflow-hidden">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-cream/50 border-b border-charcoal/5">
                  <th className="px-6 py-5 text-[10px] uppercase tracking-widest font-bold text-charcoal/40">Order Details</th>
                  <th className="px-6 py-5 text-[10px] uppercase tracking-widest font-bold text-charcoal/40">Customer</th>
                  <th className="px-6 py-5 text-[10px] uppercase tracking-widest font-bold text-charcoal/40">Total</th>
                  <th className="px-6 py-5 text-[10px] uppercase tracking-widest font-bold text-charcoal/40">Status</th>
                  <th className="px-6 py-5 text-[10px] uppercase tracking-widest font-bold text-charcoal/40 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-charcoal/5">
                {filteredOrders.map((order: any) => (
                  <tr key={order._id} className="hover:bg-warm-white/30 transition-colors group">
                    <td className="px-6 py-5">
                      <div className="font-sans font-bold text-charcoal text-sm">{order.orderNumber}</div>
                      <div className="flex items-center gap-1.5 text-[10px] text-charcoal/40 mt-1 uppercase font-bold tracking-widest">
                        <Calendar className="h-3 w-3" /> {new Date(order.createdAt).toLocaleDateString()}
                      </div>
                    </td>
                    <td className="px-6 py-5">
                      <div className="font-sans font-bold text-charcoal text-sm">{order.customer.name}</div>
                      <div className="text-xs text-charcoal/40 font-sans">{order.customer.email}</div>
                    </td>
                    <td className="px-6 py-5 font-sans font-bold text-charcoal text-sm">₹{order.total.toLocaleString('en-IN')}</td>
                    <td className="px-6 py-5">
                      <span className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest border ${statusColors[order.status]}`}>
                        {order.status}
                      </span>
                    </td>
                    <td className="px-6 py-5 text-right">
                      <button 
                        onClick={() => setSelectedOrder(order)}
                        className="p-2 hover:bg-charcoal/5 rounded-lg text-charcoal/40 hover:text-charcoal transition-all"
                      >
                        <Eye className="h-5 w-5" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="h-64 flex flex-col items-center justify-center text-charcoal/10 border-2 border-dashed border-charcoal/5 rounded-3xl">
            <ShoppingBag className="h-16 w-16 mb-4 opacity-5" />
            <p className="font-serif text-xl italic text-charcoal/40">No acquisitions recorded</p>
          </div>
        )}
      </div>

      {/* Detail Modal */}
      <AnimatePresence>
        {selectedOrder && (
          <div className="fixed inset-0 z-[60] flex items-end md:items-center justify-center p-0 md:p-4">
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setSelectedOrder(null)} className="absolute inset-0 bg-charcoal/40 backdrop-blur-sm" />
            <motion.div initial={{ opacity: 0, y: 100 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 100 }} className="relative w-full max-w-2xl bg-white rounded-t-3xl md:rounded-3xl shadow-2xl overflow-hidden max-h-[90vh] flex flex-col">
              <div className="p-8 border-b border-charcoal/5 flex justify-between items-center bg-cream/30">
                <div>
                  <h2 className="font-serif text-2xl text-charcoal italic">{selectedOrder.orderNumber}</h2>
                  <p className="text-[10px] uppercase tracking-widest font-bold text-charcoal/40 mt-1">Placed on {new Date(selectedOrder.createdAt).toLocaleString()}</p>
                </div>
                <button onClick={() => setSelectedOrder(null)} className="p-2 hover:bg-charcoal/10 rounded-full transition-colors"><XCircle className="h-6 w-6 text-charcoal/30" /></button>
              </div>

              <div className="flex-1 overflow-y-auto p-8 space-y-10">
                {/* Status Update */}
                <div className="bg-warm-white p-6 rounded-2xl space-y-4">
                  <h3 className="text-[10px] uppercase tracking-widest font-bold text-charcoal/40 flex items-center gap-2"><Clock className="h-3 w-3" /> Update Logistics Status</h3>
                  <div className="flex flex-wrap gap-2">
                    {['pending', 'processing', 'shipped', 'delivered', 'cancelled'].map((status) => (
                      <button 
                        key={status}
                        onClick={() => updateOrderStatus(selectedOrder._id, status)}
                        className={`flex-1 min-w-[100px] px-3 py-2 rounded-xl text-[10px] font-bold uppercase tracking-widest border transition-all ${selectedOrder.status === status ? statusColors[status] : 'border-charcoal/10 text-charcoal/30 hover:border-charcoal/30'}`}
                      >
                        {status}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Customer & Shipping */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                  <div className="space-y-4">
                    <h3 className="text-[10px] uppercase tracking-widest font-bold text-charcoal/40 flex items-center gap-2"><Mail className="h-3 w-3" /> Customer Intelligence</h3>
                    <div className="space-y-1">
                      <p className="font-sans font-bold text-charcoal">{selectedOrder.customer.name}</p>
                      <p className="font-sans text-sm text-charcoal/60">{selectedOrder.customer.email}</p>
                    </div>
                  </div>
                  <div className="space-y-4">
                    <h3 className="text-[10px] uppercase tracking-widest font-bold text-charcoal/40 flex items-center gap-2"><MapPin className="h-3 w-3" /> Destination Registry</h3>
                    <address className="not-italic font-sans text-sm text-charcoal/60 leading-relaxed">
                      {selectedOrder.customer.address}<br />
                      {selectedOrder.customer.city}, PIN: {selectedOrder.customer.pincode}
                    </address>
                  </div>
                </div>

                {/* Items */}
                <div className="space-y-4">
                  <h3 className="text-[10px] uppercase tracking-widest font-bold text-charcoal/40 flex items-center gap-2"><ShoppingBag className="h-3 w-3" /> Line Items</h3>
                  <div className="space-y-3">
                    {selectedOrder.items.map((item: any, idx: number) => (
                      <div key={idx} className="flex items-center gap-4 bg-warm-white/50 p-3 rounded-2xl border border-charcoal/5">
                        <div className="h-16 w-14 bg-cream rounded-xl overflow-hidden flex-shrink-0">
                          <img src={item.image} className="w-full h-full object-cover" />
                        </div>
                        <div className="flex-1">
                          <p className="font-sans font-bold text-charcoal text-sm">{item.name}</p>
                          <p className="text-xs text-charcoal/40">{item.quantity} Unit{item.quantity > 1 ? 's' : ''}</p>
                        </div>
                        <div className="text-right">
                          <p className="font-sans font-bold text-charcoal text-sm">₹{(item.price * item.quantity).toLocaleString('en-IN')}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Summary */}
                <div className="border-t border-charcoal/5 pt-6 space-y-2">
                  <div className="flex justify-between text-xs text-charcoal/40 font-bold uppercase tracking-widest">
                    <span>Subtotal</span>
                    <span>₹{selectedOrder.subtotal.toLocaleString('en-IN')}</span>
                  </div>
                  {selectedOrder.discount > 0 && (
                    <div className="flex justify-between text-xs text-sage font-bold uppercase tracking-widest">
                      <span>Voucher Applied ({selectedOrder.couponCode})</span>
                      <span>- ₹{selectedOrder.discount.toLocaleString('en-IN')}</span>
                    </div>
                  )}
                  <div className="flex justify-between items-center pt-2">
                    <span className="font-sans font-bold text-charcoal uppercase tracking-widest text-sm">Final Acquisition Value</span>
                    <span className="font-serif text-3xl text-charcoal">₹{selectedOrder.total.toLocaleString('en-IN')}</span>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
