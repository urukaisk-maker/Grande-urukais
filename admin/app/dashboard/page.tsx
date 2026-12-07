'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { api } from '@/lib/api';
import type { AdminStats, Category, PaginatedResponse, Product } from '@/lib/types';
import { formatCurrency, formatDate } from '@/lib/utils';
import AdminLayout from '@/components/layout/admin-layout';
import ProductVisual from '@/components/products/product-visual';
import {
  Package, ShoppingCart, Users, Euro, AlertTriangle,
  BookOpen, Globe, GitFork, ArrowRight, Tag,
} from 'lucide-react';

const IMG =
  'https://raw.githubusercontent.com/urukaisk-maker/Grande-urukais/main/urukaiscom/public/img';

const quickAccess = [
  {
    label: 'El libro',
    description: 'libro.urukais.com · 38 capítulos gratis',
    href: 'https://libro.urukais.com',
    Icon: BookOpen,
    gradient: 'from-violet-500 to-fuchsia-600',
  },
  {
    label: 'urukais.com',
    description: 'El taller abierto en la web',
    href: 'https://urukais.com',
    Icon: Globe,
    gradient: 'from-cyan-500 to-blue-600',
  },
  {
    label: 'GitHub',
    description: 'github.com/urukaisk-maker · código abierto',
    href: 'https://github.com/urukaisk-maker',
    Icon: GitFork,
    gradient: 'from-zinc-500 to-zinc-700',
  },
];

export default function DashboardPage() {
  const [stats, setStats] = useState<AdminStats | null>(null);
  const [categories, setCategories] = useState<Category[]>([]);
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get('/admin/stats')
      .then((res) => setStats(res.data))
      .catch(() => {})
      .finally(() => setLoading(false));
    api.get('/admin/categories')
      .then((res) => setCategories(res.data))
      .catch(() => {});
    api.get<PaginatedResponse<Product>>('/admin/products?page=1&limit=50')
      .then((res) => setProducts(res.data.data))
      .catch(() => {});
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

  // Destacados: el libro primero y luego el resto de productos
  const book = products.find((p) => p.name.toLowerCase().includes('libro del desarrollador'));
  const featured = (book ? [book, ...products.filter((p) => p !== book)] : products).slice(0, 4);

  return (
    <AdminLayout>
      {/* ─── Libro destacado ─────────────────────────────── */}
      <div className="relative overflow-hidden rounded-2xl border border-slate-800 mb-8">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={`${IMG}/book-art.jpg`}
          alt=""
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-slate-950/90 via-slate-950/70 to-slate-950/30" />
        <div className="relative p-8">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-cyan-400/30 bg-cyan-500/15 px-3 py-1 text-xs font-semibold text-cyan-300">
            <BookOpen className="w-3.5 h-3.5" />
            Libro destacado
          </span>
          <h1 className="mt-4 text-3xl font-extrabold text-white">
            El libro del desarrollador web
          </h1>
          <p className="mt-2 max-w-xl text-slate-300">
            38 capítulos en 7 niveles, ejercicios con solución, proyectos guiados
            y retos semanales. Gratis y abierto, como todo Urukais.
          </p>
          <div className="mt-5 flex flex-wrap gap-3">
            <a
              href="https://libro.urukais.com"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-cyan-500 to-violet-600 px-5 py-2.5 font-semibold text-white shadow-lg shadow-violet-600/25 transition hover:brightness-110"
            >
              Leer el libro
              <ArrowRight className="w-4 h-4" />
            </a>
            <Link
              href="/products"
              className="inline-flex items-center gap-2 rounded-lg border border-slate-600 bg-slate-800/70 px-5 py-2.5 font-semibold text-slate-100 backdrop-blur transition hover:border-cyan-400/50 hover:text-cyan-200"
            >
              Ver productos
            </Link>
          </div>
        </div>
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

      {/* ─── Categorías con foto ─────────────────────────── */}
      {categories.length > 0 && (
        <div className="mb-8">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold text-slate-100">Categorías</h2>
            <Link href="/categories" className="inline-flex items-center gap-1 text-sm font-medium text-cyan-300 hover:text-cyan-200 transition">
              Ver todas
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-6 gap-4">
            {categories.map((cat) => (
              <Link
                key={cat.id}
                href="/categories"
                className="group overflow-hidden rounded-2xl border border-slate-800 bg-slate-900/70 shadow-[0_0_24px_rgba(34,211,238,0.06)] backdrop-blur transition hover:border-cyan-400/40"
              >
                {cat.imageUrl ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={cat.imageUrl} alt="" className="h-24 w-full object-cover transition group-hover:scale-105" />
                ) : (
                  <div className="flex h-24 w-full items-center justify-center bg-slate-800 text-slate-500">
                    <Tag className="w-8 h-8" />
                  </div>
                )}
                <div className="p-3">
                  <p className="text-sm font-medium text-slate-100 truncate">{cat.name}</p>
                  <p className="text-xs text-slate-400">{cat._count?.products || 0} productos</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      )}

      {/* ─── Productos destacados ────────────────────────── */}
      {featured.length > 0 && (
        <div className="mb-8">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold text-slate-100">Productos destacados</h2>
            <Link href="/products" className="inline-flex items-center gap-1 text-sm font-medium text-cyan-300 hover:text-cyan-200 transition">
              Ver todos
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
            {featured.map((product) => (
              <Link
                key={product.id}
                href={`/products/${product.id}`}
                className="group overflow-hidden rounded-2xl border border-slate-800 bg-slate-900/70 shadow-[0_0_24px_rgba(34,211,238,0.06)] backdrop-blur transition hover:border-cyan-400/40"
              >
                <ProductVisual product={product} size="lg" />
                <div className="p-4">
                  <p className="text-sm font-medium text-slate-100 truncate">{product.name}</p>
                  <div className="mt-2 flex items-center justify-between">
                    <span className="inline-flex px-2 py-0.5 text-xs font-medium rounded-full bg-slate-800 border border-slate-700 text-slate-300">
                      {product.category?.name || '—'}
                    </span>
                    {product.price === 0 ? (
                      <span className="text-sm font-semibold text-emerald-300">Gratis</span>
                    ) : (
                      <span className="text-sm font-semibold text-slate-100">{formatCurrency(product.price)}</span>
                    )}
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      )}

      {/* ─── Accesos rápidos ─────────────────────────────── */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
        {quickAccess.map((item) => {
          const Icon = item.Icon;
          return (
            <a
              key={item.href}
              href={item.href}
              target="_blank"
              rel="noreferrer"
              className="group flex items-center gap-4 rounded-2xl border border-slate-800 bg-slate-900/70 p-4 shadow-[0_0_24px_rgba(34,211,238,0.06)] backdrop-blur transition hover:border-cyan-400/40"
            >
              <div className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br ${item.gradient} text-white shadow-lg`}>
                <Icon className="w-5 h-5" />
              </div>
              <div className="min-w-0">
                <p className="text-sm font-semibold text-slate-100">{item.label}</p>
                <p className="text-xs text-slate-400 truncate">{item.description}</p>
              </div>
              <ArrowRight className="ml-auto w-4 h-4 shrink-0 text-slate-500 transition group-hover:text-cyan-300" />
            </a>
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
