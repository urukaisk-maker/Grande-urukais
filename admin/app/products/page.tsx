'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { api } from '@/lib/api';
import type { PaginatedResponse, Product } from '@/lib/types';
import { formatCurrency } from '@/lib/utils';
import AdminLayout from '@/components/layout/admin-layout';
import { Plus, Pencil, Trash2, Package } from 'lucide-react';
import { toast } from 'sonner';

export default function ProductsPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  const loadProducts = () => {
    api.get<PaginatedResponse<Product>>('/admin/products?page=1&limit=50')
      .then((res) => setProducts(res.data.data))
      .catch(() => toast.error('Error al cargar productos'))
      .finally(() => setLoading(false));
  };

  useEffect(() => { loadProducts(); }, []);

  const handleDelete = async (id: string, name: string) => {
    if (!confirm(`¿Eliminar "${name}"?`)) return;
    try {
      await api.delete(`/admin/products/${id}`);
      toast.success('Producto eliminado');
      loadProducts();
    } catch {
      toast.error('Error al eliminar');
    }
  };

  return (
    <AdminLayout>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-slate-100">Productos</h1>
          <p className="text-slate-400 mt-1">{products.length} productos en total</p>
        </div>
        <Link
          href="/products/new"
          className="flex items-center gap-2 bg-gradient-to-r from-cyan-500 to-violet-600 text-white shadow-lg shadow-violet-600/25 hover:brightness-110 px-4 py-2.5 rounded-lg font-medium hover:brightness-110 transition"
        >
          <Plus className="w-5 h-5" />
          Nuevo producto
        </Link>
      </div>

      <div className="rounded-2xl border border-slate-800 bg-slate-900/70 shadow-[0_0_24px_rgba(34,211,238,0.06)] backdrop-blur overflow-hidden">
        {loading ? (
          <div className="flex items-center justify-center h-64">
            <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-cyan-400" />
          </div>
        ) : products.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-64 text-slate-400">
            <Package className="w-12 h-12 mb-3" />
            <p>No hay productos</p>
          </div>
        ) : (
          <table className="w-full">
            <thead className="bg-slate-800/60 border-b border-slate-800">
              <tr>
                <th className="text-left px-6 py-3 text-xs font-semibold text-slate-400 uppercase tracking-wider">Producto</th>
                <th className="text-left px-6 py-3 text-xs font-semibold text-slate-400 uppercase tracking-wider">Categoría</th>
                <th className="text-right px-6 py-3 text-xs font-semibold text-slate-400 uppercase tracking-wider">Precio</th>
                <th className="text-right px-6 py-3 text-xs font-semibold text-slate-400 uppercase tracking-wider">Stock</th>
                <th className="text-center px-6 py-3 text-xs font-semibold text-slate-400 uppercase tracking-wider">Estado</th>
                <th className="text-right px-6 py-3 text-xs font-semibold text-slate-400 uppercase tracking-wider">Acciones</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800">
              {products.map((product) => (
                <tr key={product.id} className="hover:bg-slate-800/50 transition">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      {product.images && product.images.length > 0 ? (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img
                          src={[...product.images].sort((a, b) => a.order - b.order)[0].url}
                          alt=""
                          className="h-12 w-12 rounded-lg object-cover border border-slate-700"
                        />
                      ) : (
                        <div className="flex h-12 w-12 items-center justify-center rounded-lg border border-slate-700 bg-slate-800 text-slate-500">
                          <Package className="w-5 h-5" />
                        </div>
                      )}
                      <div>
                        <div className="text-sm font-medium text-slate-100">{product.name}</div>
                        <div className="text-xs text-slate-400">{product._count?.reviews || 0} reseñas</div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-sm text-slate-300">{product.category?.name || '—'}</td>
                  <td className="px-6 py-4 text-sm font-medium text-slate-100 text-right">{product.price === 0 ? <span className="text-emerald-300 font-semibold">Gratis</span> : formatCurrency(product.price)}</td>
                  <td className="px-6 py-4 text-right">
                    <span className={`text-sm font-medium ${product.stock <= 10 ? 'text-rose-300' : 'text-slate-100'}`}>
                      {product.stock}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-center">
                    <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                      product.isActive ? 'bg-emerald-500/15 text-emerald-300 border border-emerald-400/30' : 'bg-slate-800 text-slate-400 border border-slate-700'
                    }`}>
                      {product.isActive ? 'Activo' : 'Inactivo'}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <div className="flex items-center justify-end gap-2">
                      <Link href={`/products/${product.id}`} className="text-slate-400 hover:text-cyan-300 transition">
                        <Pencil className="w-5 h-5" />
                      </Link>
                      <button
                        onClick={() => handleDelete(product.id, product.name)}
                        className="text-slate-400 hover:text-rose-300 transition"
                      >
                        <Trash2 className="w-5 h-5" />
                      </button>
                    </div>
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
