'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { api } from '@/lib/api';
import type { Category } from '@/lib/types';
import AdminLayout from '@/components/layout/admin-layout';
import { toast } from 'sonner';
import { ArrowLeft, Save } from 'lucide-react';

export default function NewProductPage() {
  const router = useRouter();
  const [categories, setCategories] = useState<Category[]>([]);
  const [saving, setSaving] = useState(false);

  const [form, setForm] = useState({
    name: '',
    description: '',
    price: '',
    stock: '',
    isActive: true,
    categoryId: '',
  });

  useEffect(() => {
    api.get('/admin/categories').then((res) => {
      setCategories(res.data);
      if (res.data.length > 0) setForm((f) => ({ ...f, categoryId: res.data[0].id }));
    });
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      const res = await api.post('/admin/products', {
        name: form.name,
        description: form.description,
        price: parseFloat(form.price),
        stock: parseInt(form.stock, 10),
        isActive: form.isActive,
        categoryId: form.categoryId,
      });
      toast.success('Producto creado. Ahora puedes añadir imágenes.');
      router.push(`/products/${res.data.id}`);
    } catch (error: any) {
      toast.error(error.response?.data?.message || 'Error al crear producto');
      setSaving(false);
    }
  };

  return (
    <AdminLayout>
      <div className="mb-6">
        <button onClick={() => router.push('/products')} className="flex items-center gap-2 text-slate-400 hover:text-white transition mb-4">
          <ArrowLeft className="w-4 h-4" />
          Volver
        </button>
        <h1 className="text-2xl font-bold text-slate-100">Nuevo producto</h1>
      </div>

      <div className="rounded-2xl border border-slate-800 bg-slate-900/70 shadow-[0_0_24px_rgba(34,211,238,0.06)] backdrop-blur p-8 max-w-2xl">
        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="block text-sm font-medium text-slate-300 mb-1.5">Nombre</label>
            <input
              type="text" value={form.name} required
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              className="w-full px-4 py-2.5 border border-slate-700 bg-slate-800/70 text-slate-100 placeholder-slate-500 rounded-lg focus:ring-2 focus:border-cyan-400 focus:ring-cyan-400/40  outline-none"
              placeholder="Nombre del producto"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-300 mb-1.5">Descripción</label>
            <textarea
              value={form.description} required rows={3}
              onChange={(e) => setForm({ ...form, description: e.target.value })}
              className="w-full px-4 py-2.5 border border-slate-700 bg-slate-800/70 text-slate-100 placeholder-slate-500 rounded-lg focus:ring-2 focus:border-cyan-400 focus:ring-cyan-400/40  outline-none"
              placeholder="Descripción del producto"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-1.5">Precio (€)</label>
              <input
                type="number" step="0.01" value={form.price} required
                onChange={(e) => setForm({ ...form, price: e.target.value })}
                className="w-full px-4 py-2.5 border border-slate-700 bg-slate-800/70 text-slate-100 placeholder-slate-500 rounded-lg focus:ring-2 focus:border-cyan-400 focus:ring-cyan-400/40  outline-none"
                placeholder="29.99"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-1.5">Stock</label>
              <input
                type="number" value={form.stock} required
                onChange={(e) => setForm({ ...form, stock: e.target.value })}
                className="w-full px-4 py-2.5 border border-slate-700 bg-slate-800/70 text-slate-100 placeholder-slate-500 rounded-lg focus:ring-2 focus:border-cyan-400 focus:ring-cyan-400/40  outline-none"
                placeholder="50"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-300 mb-1.5">Categoría</label>
            <select
              value={form.categoryId} required
              onChange={(e) => setForm({ ...form, categoryId: e.target.value })}
              className="w-full px-4 py-2.5 border border-slate-700 bg-slate-800/70 text-slate-100 placeholder-slate-500 rounded-lg focus:ring-2 focus:border-cyan-400 focus:ring-cyan-400/40  outline-none bg-slate-800/70"
            >
              {categories.map((cat) => (
                <option key={cat.id} value={cat.id}>{cat.name}</option>
              ))}
            </select>
          </div>

          <label className="flex items-center gap-2 cursor-pointer">
            <input
              type="checkbox" checked={form.isActive}
              onChange={(e) => setForm({ ...form, isActive: e.target.checked })}
              className="w-5 h-5 rounded border-slate-600 bg-slate-800 accent-cyan-400"
            />
            <span className="text-sm font-medium text-slate-300">Producto activo</span>
          </label>

          <button
            type="submit" disabled={saving}
            className="flex items-center gap-2 bg-gradient-to-r from-cyan-500 to-violet-600 text-white shadow-lg shadow-violet-600/25 hover:brightness-110 px-6 py-2.5 rounded-lg font-medium hover:brightness-110 transition disabled:opacity-50"
          >
            <Save className="w-5 h-5" />
            {saving ? 'Guardando...' : 'Crear producto'}
          </button>
        </form>
      </div>
    </AdminLayout>
  );
}
