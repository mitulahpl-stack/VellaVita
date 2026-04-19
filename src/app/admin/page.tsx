"use client";
import { motion } from 'framer-motion';
import { 
  TrendingUp, 
  ShoppingBag, 
  Users, 
  ArrowUpRight, 
  ArrowDownRight,
  PackageCheck,
  Star
} from 'lucide-react';

const stats = [
  { label: 'Total Revenue', value: '₹1,24,500', icon: TrendingUp, change: '+12.5%', isPositive: true },
  { label: 'Total Orders', value: '142', icon: ShoppingBag, change: '+8.2%', isPositive: true },
  { label: 'Active Customers', value: '1,024', icon: Users, change: '-2.4%', isPositive: false },
  { label: 'Products Sold', value: '385', icon: PackageCheck, change: '+15.7%', isPositive: true },
];

export default function AdminDashboard() {
  return (
    <div className="space-y-10">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="font-serif text-4xl text-charcoal mb-2">Dashboard Overview</h1>
          <p className="font-sans text-charcoal/50 text-sm tracking-wide">Welcome back to ZYOVEL Global Headquarters.</p>
        </div>
        <div className="flex items-center gap-3">
          <div className="px-4 py-2 bg-sage/10 text-sage rounded-full font-sans text-xs font-bold uppercase tracking-widest border border-sage/20">
            Live Operations
          </div>
          <span className="text-charcoal/20">|</span>
          <p className="font-sans text-xs text-charcoal/40 uppercase tracking-widest">April 2024</p>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className="bg-white p-8 rounded-2xl border border-charcoal/5 shadow-sm hover:shadow-md transition-all group"
          >
            <div className="flex items-start justify-between mb-6">
              <div className="p-3 bg-cream text-charcoal rounded-xl group-hover:bg-charcoal group-hover:text-cream transition-colors duration-300">
                <stat.icon className="h-6 w-6" />
              </div>
              <div className={`flex items-center gap-1 font-sans text-xs font-bold px-2 py-1 rounded-full ${
                stat.isPositive ? 'bg-sage/10 text-sage' : 'bg-terracotta/10 text-terracotta'
              }`}>
                {stat.isPositive ? <ArrowUpRight className="h-3 w-3" /> : <ArrowDownRight className="h-3 w-3" />}
                {stat.change}
              </div>
            </div>
            <p className="font-sans text-xs font-medium text-charcoal/40 uppercase tracking-widest mb-1">{stat.label}</p>
            <h2 className="font-sans text-2xl font-bold text-charcoal">{stat.value}</h2>
          </motion.div>
        ))}
      </div>

      {/* Main Content Sections */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Recent Orders Table */}
        <div className="lg:col-span-2 bg-white rounded-2xl border border-charcoal/5 shadow-sm overflow-hidden">
          <div className="p-8 border-b border-charcoal/5 flex items-center justify-between bg-cream/30">
            <h3 className="font-serif text-xl text-charcoal italic">Recent Acquisitions</h3>
            <button className="text-xs uppercase tracking-widest text-gold font-bold hover:text-charcoal transition-colors">View All</button>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="bg-warm-white">
                  <th className="px-8 py-4 text-left font-sans text-[10px] uppercase tracking-[0.2em] text-charcoal/40 font-bold">Order ID</th>
                  <th className="px-8 py-4 text-left font-sans text-[10px] uppercase tracking-[0.2em] text-charcoal/40 font-bold">Customer</th>
                  <th className="px-8 py-4 text-left font-sans text-[10px] uppercase tracking-[0.2em] text-charcoal/40 font-bold">Status</th>
                  <th className="px-8 py-4 text-left font-sans text-[10px] uppercase tracking-[0.2em] text-charcoal/40 font-bold">Amount</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-charcoal/5">
                {[
                  { id: 'ORD-7241', customer: 'Aarav Sharma', status: 'In Transit', amount: '₹12,400' },
                  { id: 'ORD-7242', customer: 'Priya Patel', status: 'Processing', amount: '₹8,900' },
                  { id: 'ORD-7243', customer: 'Rohan Gupta', status: 'Delivered', amount: '₹14,500' },
                  { id: 'ORD-7244', customer: 'Ananya Iyer', status: 'New', amount: '₹11,200' },
                ].map((order) => (
                  <tr key={order.id} className="hover:bg-cream/20 transition-colors">
                    <td className="px-8 py-5 font-sans text-sm font-medium text-charcoal">{order.id}</td>
                    <td className="px-8 py-5 font-sans text-sm text-charcoal/70">{order.customer}</td>
                    <td className="px-8 py-5">
                      <span className={`px-3 py-1 rounded-full font-sans text-[10px] font-bold uppercase tracking-wider ${
                        order.status === 'Delivered' ? 'bg-sage/10 text-sage' : 'bg-gold/10 text-gold'
                      }`}>
                        {order.status}
                      </span>
                    </td>
                    <td className="px-8 py-5 font-sans text-sm font-bold text-charcoal">{order.amount}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Featured Review / Feedback */}
        <div className="bg-charcoal text-cream rounded-2xl p-8 flex flex-col justify-between relative overflow-hidden">
          <div className="relative z-10">
            <div className="flex gap-1 text-gold mb-6">
              {[...Array(5)].map((_, i) => <Star key={i} className="h-4 w-4 fill-current" />)}
            </div>
            <p className="font-serif text-2xl italic leading-relaxed mb-8">
              "The Velvet Rose fragrance is more than just a scent, it's a statement of elegance that lasts from sunrise to sunset."
            </p>
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 bg-cream rounded-full flex items-center justify-center text-charcoal font-serif italic text-lg shadow-inner">
                V
              </div>
              <div>
                <p className="font-sans text-sm font-bold tracking-wide">Vikram Malhotra</p>
                <p className="font-sans text-xs text-cream/50 uppercase tracking-widest">Verified Collector</p>
              </div>
            </div>
          </div>
          {/* Background decoration for the feedback card */}
          <div className="absolute top-[-20%] right-[-20%] w-[150px] h-[150px] bg-gold rounded-full blur-[80px] opacity-20" />
        </div>
      </div>
    </div>
  );
}
