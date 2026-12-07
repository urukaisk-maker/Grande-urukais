'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { api } from '@/lib/api';
import type { PaginatedResponse, Order } from '@/lib/types';
import { formatCurrency, formatDate } from '@/lib/utils';
import AdminLayout from '@/components/layout/admin-layout';
import { toast } from 'sonner';
import { ShoppingCart } from 'lucide-react';

const statusColors: Record<string, string> = {
  PENDING: 'bg-amber-500/15 text-amber-300 border border-amber-400/30',
  PAID: 'bg-cyan-500/15 text-cyan-300 border border-cyan-400/30',
  SHIPPED: 'bg-violet-500/15 text-violet-300 border border-violet-400/30',
  DELIVERED: 'bg-emerald-500/15 text-emerald-300 border border-emerald-400/30',
  CANCELLED: 'bg-rose-500/15 text-rose-300 border border-rose-400/30',
  REFUNDED: 'bg-slate-700/60 text-slate-300 border border-slate-600/50',
};

export default function OrdersPage() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get<PaginatedResponse<Order>>('/admin/orders?page=1&limit=50')
      .then((res) => setOrders(res.data.data))
      .catch(() => toast.error('Error al cargar pedidos'))
      .finally(() => setLoading(false));
  }, []);

  return (
    <AdminLayout>
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-slate-100">Pedidos</h1>
        <p className="text-slate-400 mt-1">{orders.length} pedidos en total</p>
      </div>

      <div className="rounded-2xl border border-slate-800 bg-slate-900/70 shadow-[0_0_24px_rgba(34,211,238,0.06)] backdrop-blur overflow-hidden">
        {loading ? (
          <div className="flex items-center justify-center h-64">
            <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-cyan-400" />
          </div>
        ) : orders.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-64 text-slate-400">
            <ShoppingCart className="w-12 h-12 mb-3" />
            <p>No hay pedidos</p>
          </div>
        ) : (
          <table className="w-full">
            <thead className="bg-slate-800/60 border-b border-slate-800">
              <tr>
                <th className="text-left px-6 py-3 text-xs font-semibold text-slate-400 uppercase tracking-wider">Pedido</th>
                <th className="text-left px-6 py-3 text-xs font-semibold text-slate-400 uppercase tracking-wider">Cliente</th>
                <th className="text-right px-6 py-3 text-xs font-semibold text-slate-400 uppercase tracking-wider">Total</th>
                <th className="text-center px-6 py-3 text-xs font-semibold text-slate-400 uppercase tracking-wider">Estado</th>
                <th className="text-left px-6 py-3 text-xs font-semibold text-slate-400 uppercase tracking-wider">Fecha</th>
                <th className="text-right px-6 py-3 text-xs font-semibold text-slate-400 uppercase tracking-wider">Acción</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800">
              {orders.map((order) => (
                <tr key={order.id} className="hover:bg-slate-800/50 transition">
                  <td className="px-6 py-4 text-sm font-medium text-slate-100">
                    #{order.id.slice(-8)}
                  </td>
                  <td className="px-6 py-4">
                    <div className="text-sm font-medium text-slate-100">{order.customerName}</div>
                    <div className="text-xs text-slate-400">{order.customerEmail}</div>
                  </td>
                  <td className="px-6 py-4 text-sm font-bold text-slate-100 text-right">
                    {formatCurrency(order.total)}
                  </td>
                  <td className="px-6 py-4 text-center">
                    <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${statusColors[order.status] || 'bg-slate-800'}`}>
                      {order.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-sm text-slate-400">
                    {formatDate(order.createdAt)}
                  </td>
                  <td className="px-6 py-4 text-right">
                    <Link href={`/orders/${order.id}`}
                      className="text-cyan-300 hover:text-cyan-300 text-sm font-medium">
                      Ver detalle
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </AdminLayout>
  );
}
