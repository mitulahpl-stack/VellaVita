"use client";
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { 
  LayoutDashboard, 
  Package, 
  Users, 
  ShoppingBag, 
  Settings, 
  LogOut,
  MessageSquare,
  Sparkles,
  Image as ImageIcon,
  Ticket,
  Mail
} from 'lucide-react';

const menuItems = [
  { icon: LayoutDashboard, label: 'Dashboard', href: '/admin' },
  { icon: Package, label: 'Products', href: '/admin/products' },
  { icon: ShoppingBag, label: 'Orders', href: '/admin/orders' },
  { icon: MessageSquare, label: 'Reviews', href: '/admin/reviews' },
  { icon: Mail, label: 'Inquiries', href: '/admin/inquiries' },
  { icon: Sparkles, label: 'Testimonials', href: '/admin/testimonials' },
  { icon: ImageIcon, label: 'Media Library', href: '/admin/media' },
  { icon: Users, label: 'Customers', href: '/admin/customers' },
  { icon: Sparkles, label: 'Collections', href: '/admin/collections' },
  { icon: Ticket, label: 'Coupons', href: '/admin/coupons' },
  { icon: Settings, label: 'Settings', href: '/admin/settings' },
];

export function Sidebar() {
  const pathname = usePathname();

  const handleLogout = () => {
    localStorage.removeItem('admin_token');
    window.location.href = '/admin/login';
  };

  return (
    <aside className="fixed left-0 top-0 h-screen w-64 bg-charcoal text-cream flex flex-col z-50">
      <div className="p-8 border-b border-cream/10">
        <h1 className="font-serif text-2xl italic tracking-wide">ZYOVEL</h1>
        <p className="text-[10px] uppercase tracking-[0.2em] text-gold mt-1">Admin Panel</p>
      </div>

      <nav className="flex-1 py-10 px-4 space-y-2">
        {menuItems.map((item) => {
          const isActive = pathname === item.href;
          return (
            <Link
              key={item.label}
              href={item.href}
              className={`flex items-center gap-4 px-4 py-3 rounded-lg transition-all duration-300 group ${
                isActive 
                  ? 'bg-cream text-charcoal shadow-lg' 
                  : 'hover:bg-cream/10 text-cream/70 hover:text-cream'
              }`}
            >
              <item.icon className={`h-5 w-5 ${isActive ? 'text-sage' : 'group-hover:text-gold'}`} />
              <span className="font-sans text-sm font-medium tracking-wide">
                {item.label}
              </span>
            </Link>
          );
        })}
      </nav>

      <div className="p-4 border-t border-cream/10">
        <button
          onClick={handleLogout}
          className="flex items-center gap-4 px-4 py-3 w-full rounded-lg text-cream/70 hover:text-terracotta hover:bg-terracotta/10 transition-all duration-300"
        >
          <LogOut className="h-5 w-5" />
          <span className="font-sans text-sm font-medium">Log Out</span>
        </button>
      </div>
    </aside>
  );
}
