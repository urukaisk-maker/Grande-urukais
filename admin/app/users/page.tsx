'use client';

import { useEffect, useState } from 'react';
import { api } from '@/lib/api';
import type { PaginatedResponse } from '@/lib/types';
import { formatDate } from '@/lib/utils';
import AdminLayout from '@/components/layout/admin-layout';
import { toast } from 'sonner';
import { Users } from 'lucide-react';

interface AdminUser {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  phone?: string;
  role: 'CUSTOMER' | 'ADMIN';
  createdAt: string;
  _count?: { orders: number; reviews: number };
}

export default function UsersPage() {
  const [users, setUsers] = useState<AdminUser[]>([]);
  const [loading, setLoading] = useState(true);

  const loadUsers = () => {
    api.get<PaginatedResponse<AdminUser>>('/admin/users?page=1&limit=50')
      .then((res) => setUsers(res.data.data))
      .catch(() => toast.error('Error al cargar usuarios'))
      .finally(() => setLoading(false));
  };

  useEffect(() => { loadUsers(); }, []);

  const handleRoleChange = async (id: string, role: string) => {
    try {
      await api.patch(`/admin/users/${id}/role`, { role });
      toast.success('Rol actualizado');
      loadUsers();
    } catch {
      toast.error('Error al actualizar rol');
    }
  };

  return (
    <AdminLayout>
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-slate-100">Usuarios</h1>
        <p className="text-slate-400 mt-1">{users.length} usuarios registrados</p>
      </div>

      <div className="rounded-2xl border border-slate-800 bg-slate-900/70 shadow-[0_0_24px_rgba(34,211,238,0.06)] backdrop-blur overflow-hidden">
        {loading ? (
          <div className="flex items-center justify-center h-64">
            <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-cyan-400" />
          </div>
        ) : users.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-64 text-slate-400">
            <Users className="w-12 h-12 mb-3" />
            <p>No hay usuarios</p>
          </div>
        ) : (
          <table className="w-full">
            <thead className="bg-slate-800/60 border-b border-slate-800">
              <tr>
                <th className="text-left px-6 py-3 text-xs font-semibold text-slate-400 uppercase tracking-wider">Usuario</th>
                <th className="text-left px-6 py-3 text-xs font-semibold text-slate-400 uppercase tracking-wider">Email</th>
                <th className="text-center px-6 py-3 text-xs font-semibold text-slate-400 uppercase tracking-wider">Pedidos</th>
                <th className="text-center px-6 py-3 text-xs font-semibold text-slate-400 uppercase tracking-wider">Reseñas</th>
                <th className="text-left px-6 py-3 text-xs font-semibold text-slate-400 uppercase tracking-wider">Registro</th>
                <th className="text-right px-6 py-3 text-xs font-semibold text-slate-400 uppercase tracking-wider">Rol</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800">
              {users.map((user) => (
                <tr key={user.id} className="hover:bg-slate-800/50 transition">
                  <td className="px-6 py-4">
                    <div className="text-sm font-medium text-slate-100">{user.firstName} {user.lastName}</div>
                    {user.phone && <div className="text-xs text-slate-400">{user.phone}</div>}
                  </td>
                  <td className="px-6 py-4 text-sm text-slate-300">{user.email}</td>
                  <td className="px-6 py-4 text-center text-sm text-slate-300">{user._count?.orders || 0}</td>
                  <td className="px-6 py-4 text-center text-sm text-slate-300">{user._count?.reviews || 0}</td>
                  <td className="px-6 py-4 text-sm text-slate-400">{formatDate(user.createdAt)}</td>
                  <td className="px-6 py-4 text-right">
                    <select
                      value={user.role}
                      onChange={(e) => handleRoleChange(user.id, e.target.value)}
                      className={`px-3 py-1 text-xs font-semibold rounded-full border-0 outline-none cursor-pointer ${
                        user.role === 'ADMIN' ? 'bg-violet-500/15 text-violet-300 border border-violet-400/30' : 'bg-slate-800 text-slate-300'
                      }`}
                    >
                      <option value="CUSTOMER">CUSTOMER</option>
                      <option value="ADMIN">ADMIN</option>
                    </select>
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
