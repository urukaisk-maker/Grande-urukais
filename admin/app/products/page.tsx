'use client';

import { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { api } from '@/lib/api';
import type { PaginatedResponse, Product } from '@/lib/types';
import { formatCurrency } from '@/lib/utils';
import AdminLayout from '@/components/layout/admin-layout';
import {
  Plus, Pencil, Trash2, Package, Search, SlidersHorizontal,
  BookOpen, PawPrint, Hexagon, Bot, Music, Rocket, Gamepad2, Joystick,
  Share2, Briefcase, Zap, Terminal, Hammer, Trophy, Workflow, Mail, GitFork, Users, Layers,
} from 'lucide-react';
import { toast } from 'sonner';

type IconType = typeof Package;

/**
 * Icono y degradado propios de cada producto, para cuando no tenga foto.
 * Antes todos compartían el mismo icono genérico (Package).
 */
function productVisual(product: Product): { Icon: IconType; gradient: string } {
  const key = `${product.name} ${product.category?.name ?? ''}`
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '');

  if (key.includes('github')) return { Icon: GitFork, gradient: 'from-zinc-500 to-zinc-700' };
  if (key.includes('newsletter')) return { Icon: Mail, gradient: 'from-cyan-500 to-blue-600' };
  if (key.includes('pardo')) return { Icon: PawPrint, gradient: 'from-amber-500 to-orange-600' };
  if (key.includes('colmena')) return { Icon: Hexagon, gradient: 'from-yellow-500 to-amber-600' };
  if (key.includes('agentes')) return { Icon: Bot, gradient: 'from-teal-500 to-emerald-600' };
  if (key.includes('music')) return { Icon: Music, gradient: 'from-pink-500 to-rose-600' };
  if (key.includes('nino')) return { Icon: Rocket, gradient: 'from-sky-500 to-cyan-600' };
  if (key.includes('mando')) return { Icon: Gamepad2, gradient: 'from-violet-500 to-purple-700' };
  if (key.includes('gameverse')) return { Icon: Joystick, gradient: 'from-fuchsia-500 to-pink-600' };
  if (key.includes('social')) return { Icon: Share2, gradient: 'from-blue-500 to-indigo-600' };
  if (key.includes('portfolio')) return { Icon: Briefcase, gradient: 'from-indigo-500 to-violet-600' };
  if (key.includes('klick')) return { Icon: Zap, gradient: 'from-cyan-500 to-violet-600' };
  if (key.includes('ejercicios')) return { Icon: Terminal, gradient: 'from-emerald-500 to-teal-600' };
  if (key.includes('guiados')) return { Icon: Hammer, gradient: 'from-orange-500 to-red-500' };
  if (key.includes('retos')) return { Icon: Trophy, gradient: 'from-yellow-500 to-amber-600' };
  if (key.includes('diagramas')) return { Icon: Workflow, gradient: 'from-blue-500 to-cyan-600' };
  if (key.includes('libro') || key.includes('desarrollador web')) return { Icon: BookOpen, gradient: 'from-violet-500 to-fuchsia-600' };
  if (key.includes('gaming')) return { Icon: Gamepad2, gradient: 'from-violet-500 to-purple-700' };
  if (key.includes('comunidad')) return { Icon: Users, gradient: 'from-cyan-500 to-blue-600' };
  if (key.includes('recursos')) return { Icon: Layers, gradient: 'from-emerald-500 to-teal-600' };
  return { Icon: Package, gradient: 'from-slate-500 to-slate-700' };
}

const selectClass =
  'rounded-lg border border-slate-700 bg-slate-800/70 px-3 py-2.5 text-sm text-slate-100 outline-none focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/40';

export default function ProductsPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [query, setQuery] = useState('');
  const [catFilter, setCatFilter] = useState('all');
  const [statusFilter, setStatusFilter] = useState('all');
  const [sort, setSort] = useState('recent');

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

  const categories = useMemo(() => {
    const map = new Map<string, string>();
    products.forEach((p) => {
      if (p.category) map.set(p.category.id, p.category.name);
    });
    return Array.from(map.entries()).map(([id, name]) => ({ id, name }));
  }, [products]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    const result = products.filter((p) => {
      if (catFilter !== 'all' && p.category?.id !== catFilter) return false;
      if (statusFilter === 'active' && !p.isActive) return false;
      if (statusFilter === 'inactive' && p.isActive) return false;
      if (q && !`${p.name} ${p.description} ${p.category?.name ?? ''}`.toLowerCase().includes(q)) return false;
      return true;
    });
    switch (sort) {
      case 'name-asc':
        return result.sort((a, b) => a.name.localeCompare(b.name, 'es'));
      case 'price-asc':
        return result.sort((a, b) => a.price - b.price);
      case 'price-desc':
        return result.sort((a, b) => b.price - a.price);
      case 'stock-asc':
        return result.sort((a, b) => a.stock - b.stock);
      default:
        return result;
    }
  }, [products, query, catFilter, statusFilter, sort]);

  return (
    <AdminLayout>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-slate-100">Productos</h1>
          <p className="text-slate-400 mt-1">
            {filtered.length} de {products.length} productos
          </p>
        </div>
        <Link
          href="/products/new"
          className="flex items-center gap-2 bg-gradient-to-r from-cyan-500 to-violet-600 text-white shadow-lg shadow-violet-600/25 hover:brightness-110 px-4 py-2.5 rounded-lg font-medium transition"
        >
          <Plus className="w-5 h-5" />
          Nuevo producto
        </Link>
      </div>

      {/* Herramientas profesionales: buscar, filtrar y ordenar */}
      <div className="rounded-2xl border border-slate-800 bg-slate-900/70 shadow-[0_0_24px_rgba(34,211,238,0.06)] backdrop-blur p-4 mb-6">
        <div className="flex flex-wrap items-center gap-3">
          <div className="relative flex-1 min-w-[220px]">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-[18px] w-[18px] -translate-y-1/2 text-slate-500" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Buscar por nombre o descripción…"
              className="w-full rounded-lg border border-slate-700 bg-slate-800/70 py-2.5 pl-11 pr-4 text-sm text-slate-100 placeholder-slate-500 outline-none focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/40"
            />
          </div>
          <select value={catFilter} onChange={(e) => setCatFilter(e.target.value)} className={selectClass} aria-label="Filtrar por categoría">
            <option value="all">Todas las categorías</option>
            {categories.map((c) => (
              <option key={c.id} value={c.id}>{c.name}</option>
            ))}
          </select>
          <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)} className={selectClass} aria-label="Filtrar por estado">
            <option value="all">Todos los estados</option>
            <option value="active">Activos</option>
            <option value="inactive">Inactivos</option>
          </select>
          <div className="flex items-center gap-2">
            <SlidersHorizontal className="w-4 h-4 text-slate-400" />
            <select value={sort} onChange={(e) => setSort(e.target.value)} className={selectClass} aria-label="Ordenar productos">
              <option value="recent">Más recientes</option>
              <option value="name-asc">Nombre (A-Z)</option>
              <option value="price-asc">Precio (menor a mayor)</option>
              <option value="price-desc">Precio (mayor a menor)</option>
              <option value="stock-asc">Stock (menor a mayor)</option>
            </select>
          </div>
        </div>
      </div>

      <div className="rounded-2xl border border-slate-800 bg-slate-900/70 shadow-[0_0_24px_rgba(34,211,238,0.06)] backdrop-blur overflow-hidden">
        {loading ? (
          <div className="flex items-center justify-center h-64">
            <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-cyan-400" />
          </div>
        ) : filtered.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-64 text-slate-400">
            <Package className="w-12 h-12 mb-3" />
            <p>{products.length === 0 ? 'No hay productos' : 'Ningún producto coincide con los filtros'}</p>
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
              {filtered.map((product) => {
                const visual = productVisual(product);
                const VisualIcon = visual.Icon;
                const thumb = product.images && product.images.length > 0
                  ? [...product.images].sort((a, b) => a.order - b.order)[0].url
                  : null;
                return (
                  <tr key={product.id} className="hover:bg-slate-800/50 transition">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        {thumb ? (
                          // eslint-disable-next-line @next/next/no-img-element
                          <img
                            src={thumb}
                            alt=""
                            className="h-12 w-12 rounded-lg object-cover border border-slate-700"
                          />
                        ) : (
                          <div className={`flex h-12 w-12 items-center justify-center rounded-lg bg-gradient-to-br ${visual.gradient} text-white shadow-lg`}>
                            <VisualIcon className="w-6 h-6" />
                          </div>
                        )}
                        <div>
                          <div className="text-sm font-medium text-slate-100">{product.name}</div>
                          <div className="text-xs text-slate-400">{product._count?.reviews || 0} reseñas</div>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-sm text-slate-300">{product.category?.name || '—'}</td>
                    <td className="px-6 py-4 text-sm font-medium text-slate-100 text-right">
                      {product.price === 0 ? <span className="text-emerald-300 font-semibold">Gratis</span> : formatCurrency(product.price)}
                    </td>
                    <td className="px-6 py-4 text-right">
                      <span className={`text-sm font-medium ${product.stock <= 10 ? 'text-rose-300' : 'text-slate-100'}`}>
                        {product.stock}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-center">
                      <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                        product.isActive
                          ? 'bg-emerald-500/15 text-emerald-300 border border-emerald-400/30'
                          : 'bg-slate-800 text-slate-400 border border-slate-700'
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
                );
              })}
            </tbody>
          </table>
        )}
      </div>
    </AdminLayout>
  );
}
