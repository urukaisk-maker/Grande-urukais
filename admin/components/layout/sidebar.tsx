'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  LayoutDashboard,
  Package,
  Tag,
  ShoppingCart,
  Users,
  Star,
  LogOut,
  Zap,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { logout } from '@/lib/utils';

const navItems = [
  { label: 'Dashboard', href: '/dashboard', icon: LayoutDashboard },
  { label: 'Productos', href: '/products', icon: Package },
  { label: 'Categorías', href: '/categories', icon: Tag },
  { label: 'Pedidos', href: '/orders', icon: ShoppingCart },
  { label: 'Usuarios', href: '/users', icon: Users },
  { label: 'Reseñas', href: '/reviews', icon: Star },
];

export default function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="fixed left-0 top-0 h-full w-64 bg-slate-950 border-r border-cyan-400/10 shadow-[4px_0_24px_rgba(0,0,0,0.25)] flex flex-col z-50">
      <div className="h-16 flex items-center gap-3 px-5 border-b border-slate-800">
        <div className="rounded-xl bg-gradient-to-br from-cyan-400 to-violet-600 p-2 shadow-lg shadow-violet-600/30">
          <Zap className="h-5 w-5 text-white" fill="currentColor" />
        </div>
        <h1 className="text-lg font-extrabold tracking-tight text-white">
          Urukais{' '}
          <span className="bg-gradient-to-r from-cyan-300 to-violet-400 bg-clip-text text-transparent">
            Klick
          </span>
        </h1>
      </div>

      <nav className="flex-1 p-4 space-y-1 overflow-y-auto">
        {navItems.map((item) => {
          const Icon = item.icon;
          const active = pathname === item.href || pathname.startsWith(item.href + '/');
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                'flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all',
                active
                  ? 'bg-gradient-to-r from-cyan-500/20 to-violet-600/20 text-cyan-200 shadow-[inset_0_0_0_1px_rgba(34,211,238,0.25)]'
                  : 'text-slate-400 hover:bg-slate-800/70 hover:text-white'
              )}
            >
              <Icon className="w-5 h-5" />
              {item.label}
            </Link>
          );
        })}
      </nav>

      <div className="p-4 border-t border-slate-800">
        <button
          onClick={logout}
          className="flex items-center gap-3 px-3 py-2.5 w-full rounded-lg text-sm font-medium text-slate-400 hover:bg-rose-500/10 hover:text-rose-300 transition-colors"
        >
          <LogOut className="w-5 h-5" />
          Cerrar sesión
        </button>
      </div>
    </aside>
  );
}
