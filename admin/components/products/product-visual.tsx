import {
  BookOpen, PawPrint, Hexagon, Bot, Music, Rocket, Gamepad2, Joystick,
  Share2, Briefcase, Zap, Terminal, Hammer, Trophy, Workflow, Mail,
  GitFork, Users, Layers, Package,
} from 'lucide-react';
import type { Product } from '@/lib/types';

type IconType = typeof Package;

/**
 * Icono y degradado propios de cada producto, para cuando no tenga foto.
 * Antes todos compartían el mismo icono genérico (Package).
 */
export function productVisual(product: Product): { Icon: IconType; gradient: string } {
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

/**
 * Foto del producto si existe; si no, su icono propio con degradado.
 * size="sm" para tablas (miniatura), size="lg" para tarjetas (foto grande).
 */
export default function ProductVisual({
  product,
  size = 'sm',
}: {
  product: Product;
  size?: 'sm' | 'lg';
}) {
  const visual = productVisual(product);
  const Icon = visual.Icon;
  const thumb = product.images && product.images.length > 0
    ? [...product.images].sort((a, b) => a.order - b.order)[0].url
    : null;

  // eslint-disable-next-line @next/next/no-img-element
  const thumbImg = thumb
    ? <img src={thumb} alt="" className={size === 'lg' ? 'h-36 w-full object-cover' : 'h-12 w-12 rounded-lg object-cover border border-slate-700'} />
    : null;
  if (thumbImg) return thumbImg;

  return size === 'lg' ? (
    <div className={`flex h-36 w-full items-center justify-center bg-gradient-to-br ${visual.gradient} text-white`}>
      <Icon className="w-14 h-14" />
    </div>
  ) : (
    <div className={`flex h-12 w-12 items-center justify-center rounded-lg bg-gradient-to-br ${visual.gradient} text-white shadow-lg`}>
      <Icon className="w-6 h-6" />
    </div>
  );
}
