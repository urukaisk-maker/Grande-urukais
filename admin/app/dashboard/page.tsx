'use client';

import { useEffect, useState } from 'react';
import { api } from '@/lib/api';
import type { AdminStats } from '@/lib/types';
import { formatCurrency, formatDate } from '@/lib/utils';
import AdminLayout from '@/components/layout/admin-layout';
import { Package, ShoppingCart, Users, Euro, AlertTriangle } from 'lucide-react';

export default function DashboardPage() {
  const [stats, setStats] = useState<AdminStats | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get('/admin/stats')
      .then((res) => setStats(res.data))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  if (loading || !stats) {
    return (
      <AdminLayout>
        <div className="flex items-center justify-center h-64">
          <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-cyan-400" />
        </div>
      </AdminLayout>
    );
  }

  const cards = [
    { label: 'Productos', value: stats.products, icon: Package, color: 'bg-cyan-500/15 text-cyan-300 border border-cyan-400/30' },
    { label: 'Pedidos', value: stats.orders, icon: ShoppingCart, color: 'bg-violet-500/15 text-violet-300 border border-violet-400/30' },
    { label: 'Usuarios', value: stats.users, icon: Users, color: 'bg-fuchsia-500/15 text-fuchsia-300 border border-fuchsia-400/30' },
    { label: 'Ingresos', value: formatCurrency(stats.totalRevenue), icon: Euro, color: 'bg-amber-500/15 text-amber-300 border border-amber-400/30' },
  ];

  return (
    <AdminLayout>
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-slate-100">Dashboard</h1>
        <p className="text-slate-400 mt-1">Resumen general de la tienda</p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {cards.map((card) => {
          const Icon = card.icon;
          return (
            <div key={card.label} className="rounded-2xl border border-slate-800 bg-slate-900/70 shadow-[0_0_24px_rgba(34,211,238,0.06)] backdrop-blur p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-slate-400 font-medium">{card.label}</p>
                  <p className="text-2xl font-bold text-slate-100 mt-1">{card.value}</p>
                </div>
                <div className={`${card.color} p-3 rounded-lg`}>
                  <Icon className="w-6 h-6" />
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Orders */}
        <div className="rounded-2xl border border-slate-800 bg-slate-900/70 shadow-[0_0_24px_rgba(34,211,238,0.06)] backdrop-blur p-6">
          <h2 className="text-lg font-semibold text-slate-100 mb-4">Pedidos recientes</h2>
          {stats.recentOrders.length === 0 ? (
            <p className="text-slate-400 text-sm py-8 text-center">No hay pedidos todavía</p>
          ) : (
            <div className="space-y-3">
              {stats.recentOrders.map((order) => (
                <div key={order.id} className="flex items-center justify-between py-2 border-b border-slate-800 last:border-0">
                  <div>
                    <p className="text-sm font-medium text-slate-100">{order.customerName}</p>
                    <p className="text-xs text-slate-400">{formatDate(order.createdAt)}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-bold text-slate-100">{formatCurrency(order.total)}</p>
                    <span className="text-xs px-2 py-0.5 rounded-full bg-amber-500/15 text-amber-300 border border-amber-400/30">
                      {order.status}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Low Stock */}
        <div className="rounded-2xl border border-slate-800 bg-slate-900/70 shadow-[0_0_24px_rgba(34,211,238,0.06)] backdrop-blur p-6">
          <h2 className="text-lg font-semibold text-slate-100 mb-4 flex items-center gap-2">
            <AlertTriangle className="w-5 h-5 text-amber-500" />
            Stock bajo
          </h2>
          {stats.lowStockProducts.length === 0 ? (
            <p className="text-slate-400 text-sm py-8 text-center">Todos los productos tienen buen stock</p>
          ) : (
            <div className="space-y-3">
              {stats.lowStockProducts.map((product) => (
                <div key={product.id} className="flex items-center justify-between py-2 border-b border-slate-800 last:border-0">
                  <div>
                    <p className="text-sm font-medium text-slate-100">{product.name}</p>
                    <p className="text-xs text-slate-400">{formatCurrency(product.price)}</p>
                  </div>
                  <span className={`text-sm font-bold px-2 py-1 rounded ${product.stock <= 5 ? 'bg-rose-500/15 text-rose-300 border border-rose-400/30' : 'bg-amber-500/15 text-amber-300 border border-amber-400/30'}`}>
                    {product.stock} uds
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </AdminLayout>
  );
}
