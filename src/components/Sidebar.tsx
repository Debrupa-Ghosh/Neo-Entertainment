'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  Home,
  Users,
  Briefcase,
  Calendar,
  CreditCard,
  Settings,
  X,
} from 'lucide-react';

const navItems = [
  { href: '/', label: 'Dashboard', icon: Home },
  { href: '/users', label: 'Users', icon: Users },
  { href: '/artists', label: 'Artists', icon: Briefcase },
  { href: '/events', label: 'Events', icon: Calendar },
  { href: '/bookings', label: 'Bookings', icon: CreditCard },
  { href: '/settings', label: 'Settings', icon: Settings },
];

export default function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="w-56 min-h-screen bg-white border-r border-gray-200 flex flex-col sticky top-0 h-screen">
      {/* Logo Area */}
      <div className="flex items-center justify-between px-5 py-5 border-b border-gray-100">
        <div className="flex items-center gap-2">
          {/* We use the logo image here. Make sure the user saves it as public/logo.png */}
          <img src="/logo.png" alt="NEO Entertainment" className="h-8 w-auto object-contain" />
          <span className="text-gray-900 font-bold text-sm">NEO Admin</span>
        </div>
        <button suppressHydrationWarning className="text-gray-500 hover:text-gray-700 transition-colors duration-200">
          <X size={16} strokeWidth={2} />
        </button>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-4 py-4">
        <ul className="space-y-1.5">
          {navItems.map((item) => {
            const isActive =
              item.href === '/'
                ? pathname === '/'
                : pathname.startsWith(item.href);
            const Icon = item.icon;

            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm transition-all duration-200 relative ${
                    isActive
                      ? 'bg-[#F3EAF4] text-[#855B9A] font-medium'
                      : 'text-[#475569] font-medium hover:bg-gray-50 hover:text-gray-900'
                  }`}
                >
                  <Icon size={18} strokeWidth={isActive ? 2 : 1.5} />
                  <span>{item.label}</span>
                  {isActive && (
                    <span className="absolute right-3 w-1.5 h-1.5 rounded-full bg-[#855B9A]" />
                  )}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>

      {/* Footer */}
      <div className="px-5 py-5 border-t border-gray-100">
        <p className="text-gray-400 text-[10px] text-center">
          © 2026 NEO Entertainment
        </p>
      </div>
    </aside>
  );
}
