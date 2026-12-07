'use client';

import { useEffect, useState } from 'react';
import { useRouter, useParams } from 'next/navigation';
import { api } from '@/lib/api';
import type { Order } from '@/lib/types';
import { formatCurrency, formatDate } from '@/lib/utils';
import AdminLayout from '@/components/layout/admin-layout';
import { toast } from 'sonner';
import { ArrowLeft } from 'lucide-react';

const statusColors: Record<string, string> = {
  PENDING: 'bg-amber-500/15 text-amber-300 border border-amber-400/30',
  PAID: 'bg-cyan-500/15 text-cyan-300 border border-cyan-400/30',
  SHIPPED: 'bg-violet-500/15 text-violet-300 border border-violet-400/30',
  DELIVERED: 'bg-emerald-500/15 text-emerald-300 border border-emerald-400/30',
  CANCELLED: 'bg-rose-500/15 text-rose-300 border border-rose-400/30',
  REFUNDED: 'bg-slate-700/60 text-slate-300 border border-slate-600/50',
};

const statuses = ['PENDING', 'PAID', 'SHIPPED', 'DELIVERED', 'CANCELLED', 'REFUNDED'];

export default function OrderDetailPage() {
  const router = useRouter();
  const params = useParams();
  const [order, setOrder] = useState<Order | null>(null);
  const [updating, setUpdating] = useState(false);

  useEffect(() => {
    api.get(`/admin/orders/${params.id}`)
      .then((res) => setOrder(res.data))
      .catch(() => toast.error('Pedido no encontrado'));
  }, [params]);

  const handleStatusChange = async (status: string) => {
    setUpdating(true);
    try {
      const res = await api.patch(`/admin/orders/${params.id}/status`, { status });
      setOrder(res.data);
      toast.success('Estado actualizado');
    } catch {
      toast.error('Error al actualizar');
    } finally {
      setUpdating(false);
    }
  };

  if (!order) {
    return (
      <AdminLayout>
        <div className="flex items-center justify-center h-64">
          <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-cyan-400" />
        </div>
      </AdminLayout>
    );
  }

  return (
    <AdminLayout>
      <div className="mb-6">
        <button onClick={() => router.push('/orders')} className="flex items-center gap-2 text-slate-400 hover:text-white transition mb-4">
          <ArrowLeft className="w-4 h-4" />
          Volver
        </button>
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-slate-100">Pedido #{order.id.slice(-8)}</h1>
            <p className="text-slate-400 mt-1">{formatDate(order.createdAt)}</p>
          </div>
          <div className="flex items-center gap-3">
            <span className={`inline-flex px-3 py-1 text-sm font-semibold rounded-full ${statusColors[order.status] || 'bg-slate-800'}`}>
              {order.status}
            </span>
            <select
              value={order.status}
              onChange={(e) => handleStatusChange(e.target.value)}
              disabled={updating}
              className="px-4 py-2 border border-slate-700 bg-slate-800/70 text-slate-100 placeholder-slate-500 rounded-lg text-sm font-medium bg-slate-800/70 outline-none focus:ring-2 focus:border-cyan-400 focus:ring-cyan-400/40"
            >
              {statuses.map((s) => (
                <option key={s} value={s}>{s}</option>
              ))}
            </select>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Items */}
        <div className="lg:col-span-2 rounded-2xl border border-slate-800 bg-slate-900/70 shadow-[0_0_24px_rgba(34,211,238,0.06)] backdrop-blur p-6">
          <h2 className="text-lg font-semibold text-slate-100 mb-4">Artículos</h2>
          <div className="space-y-3">
            {order.items.map((item) => (
              <div key={item.id} className="flex items-center justify-between py-3 border-b border-slate-800 last:border-0">
                <div>
                  <p className="text-sm font-medium text-slate-100">{item.productName}</p>
                  <p className="text-xs text-slate-400">{formatCurrency(item.unitPrice)} x {item.quantity}</p>
                </div>
                <p className="text-sm font-bold text-slate-100">{formatCurrency(item.unitPrice * item.quantity)}</p>
              </div>
            ))}
          </div>
          <div className="mt-4 pt-4 border-t border-slate-800 flex justify-between">
            <span className="font-semibold text-slate-100">Total</span>
            <span className="font-bold text-lg text-cyan-300">{formatCurrency(order.total)}</span>
          </div>
        </div>

        {/* Customer Info */}
        <div className="rounded-2xl border border-slate-800 bg-slate-900/70 shadow-[0_0_24px_rgba(34,211,238,0.06)] backdrop-blur p-6">
          <h2 className="text-lg font-semibold text-slate-100 mb-4">Cliente</h2>
          <div className="space-y-3 text-sm">
            <div>
              <p className="text-slate-400">Nombre</p>
              <p className="font-medium text-slate-100">{order.customerName}</p>
            </div>
            <div>
              <p className="text-slate-400">Email</p>
              <p className="font-medium text-slate-100">{order.customerEmail}</p>
            </div>
            {order.customerPhone && (
              <div>
                <p className="text-slate-400">Teléfono</p>
                <p className="font-medium text-slate-100">{order.customerPhone}</p>
              </div>
            )}
            {order.shippingAddress && (
              <div>
                <p className="text-slate-400">Dirección</p>
                <p className="font-medium text-slate-100">{order.shippingAddress}</p>
              </div>
            )}
          </div>

          {/* Payments */}
          {order.payments && order.payments.length > 0 && (
            <div className="mt-6 pt-6 border-t border-slate-800">
              <h3 className="text-sm font-semibold text-slate-100 mb-3">Pagos</h3>
              <div className="space-y-2">
                {order.payments.map((payment) => (
                  <div key={payment.id} className="flex items-center justify-between py-2 px-3 bg-slate-800/60 rounded-lg">
                    <div className="flex items-center gap-3">
                      <span className="text-xs font-semibold px-2 py-1 rounded bg-slate-700/60 text-slate-300">{payment.provider}</span>
                      <span className={`text-xs font-semibold px-2 py-1 rounded ${
                        payment.status === 'COMPLETED' ? 'bg-emerald-500/15 text-emerald-300 border border-emerald-400/30' :
                        payment.status === 'FAILED' ? 'bg-rose-500/15 text-rose-300 border border-rose-400/30' :
                        'bg-amber-500/15 text-amber-300 border border-amber-400/30'
                      }`}>{payment.status}</span>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-bold text-slate-100">{formatCurrency(payment.amount)}</p>
                      <p className="text-xs text-slate-400 uppercase">{payment.currency}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </AdminLayout>
  );
}
