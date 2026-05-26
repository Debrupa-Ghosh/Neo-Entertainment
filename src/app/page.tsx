'use client';

import {
  Users,
  Music,
  Calendar,
  ClipboardList,
  DollarSign,
} from 'lucide-react';
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Area,
  AreaChart,
} from 'recharts';
import StatusBadge from '@/components/StatusBadge';
import { revenueData, bookingsChartData, recentBookings, artistApplications } from '@/lib/data';

const stats = [
  { title: 'Total Users', value: '2,847', change: '+12.5% from last month', icon: Users, color: 'bg-gradient-to-br from-[#3b82f6] to-[#7c3aed]' },
  { title: 'Active Artists', value: '342', change: '+8.2% from last month', icon: Music, color: 'bg-gradient-to-br from-[#3b82f6] to-[#7c3aed]' },
  { title: 'Total Events', value: '1,205', change: '+15.3% from last month', icon: Calendar, color: 'bg-gradient-to-br from-[#3b82f6] to-[#7c3aed]' },
  { title: 'Bookings', value: '892', change: '+5.7% from last month', icon: ClipboardList, color: 'bg-gradient-to-br from-[#3b82f6] to-[#7c3aed]' },
  { title: 'Revenue', value: '£123K', change: '+23.1% from last month', icon: DollarSign, color: 'bg-gradient-to-br from-[#3b82f6] to-[#7c3aed]' },
];

export default function DashboardPage() {
  return (
    <div>
      {/* Header */}
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
        <p className="text-gray-500 text-sm mt-1">Welcome back! Here&apos;s what&apos;s happening today.</p>
      </div>

      {/* Stat Cards */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <div
              key={stat.title}
              className="bg-white rounded-xl p-5 border border-gray-100 shadow-sm hover:shadow-md transition-shadow duration-300"
            >
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-xs text-gray-500 font-medium">{stat.title}</p>
                  <p className="text-3xl font-bold text-gray-900 mt-1">{stat.value}</p>
                  <p className="text-[11px] text-[#9b7fb1] mt-1 w-[100px] leading-tight">
                    {stat.change}
                  </p>
                </div>
                <div className={`w-12 h-12 ${stat.color} rounded-xl flex items-center justify-center`}>
                  <Icon size={22} className="text-white" />
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-6">
        {/* Monthly Revenue */}
        <div className="bg-white rounded-xl p-6 border border-gray-100 shadow-sm">
          <h2 className="text-lg font-bold text-gray-900 mb-4">Monthly Revenue</h2>
          <ResponsiveContainer width="100%" height={280}>
            <AreaChart data={revenueData}>
              <defs>
                <linearGradient id="revenueGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#7C3AED" stopOpacity={0.15} />
                  <stop offset="95%" stopColor="#7C3AED" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
              <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fill: '#6B7280', fontSize: 12 }} />
              <YAxis axisLine={false} tickLine={false} tick={{ fill: '#6B7280', fontSize: 12 }} />
              <Tooltip
                contentStyle={{
                  backgroundColor: 'white',
                  border: '1px solid #E5E7EB',
                  borderRadius: '8px',
                  boxShadow: '0 4px 6px -1px rgba(0,0,0,0.1)',
                  fontSize: '13px',
                }}
                formatter={(value: any) => [value, 'Revenue']}
                labelStyle={{ color: '#7C3AED', fontWeight: 600 }}
              />
              <Area
                type="monotone"
                dataKey="revenue"
                stroke="#7C3AED"
                strokeWidth={2.5}
                fill="url(#revenueGradient)"
                dot={{ fill: '#7C3AED', stroke: '#fff', strokeWidth: 2, r: 5 }}
                activeDot={{ fill: '#7C3AED', stroke: '#fff', strokeWidth: 2, r: 7 }}
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        {/* Event Bookings */}
        <div className="bg-white rounded-xl p-6 border border-gray-100 shadow-sm">
          <h2 className="text-lg font-bold text-gray-900 mb-4">Event Bookings</h2>
          <ResponsiveContainer width="100%" height={280}>
            <BarChart data={bookingsChartData} margin={{ top: 10, right: 10, left: -15, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f3f4f6" />
              <XAxis 
                dataKey="month" 
                axisLine={{ stroke: '#9CA3AF' }} 
                tickLine={{ stroke: '#9CA3AF' }} 
                tick={{ fill: '#9CA3AF', fontSize: 12 }} 
                dy={10}
              />
              <YAxis 
                axisLine={{ stroke: '#9CA3AF' }} 
                tickLine={{ stroke: '#9CA3AF' }} 
                tick={{ fill: '#9CA3AF', fontSize: 12 }} 
                dx={-10}
              />
              <Tooltip
                cursor={{ fill: 'transparent' }}
                contentStyle={{
                  backgroundColor: 'white',
                  border: 'none',
                  borderRadius: '8px',
                  boxShadow: '0 4px 15px -3px rgba(0,0,0,0.1)',
                  fontSize: '13px',
                }}
                formatter={(value: any) => [value, 'Bookings']}
                labelStyle={{ color: '#4B5563', marginBottom: '4px' }}
              />
              <Bar
                dataKey="bookings"
                fill="#78498f"
                maxBarSize={60}
              />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Tables */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-6">
        {/* Recent Bookings */}
        <div className="bg-white rounded-xl p-6 border border-gray-100 shadow-sm">
          <h2 className="text-lg font-bold text-gray-900 mb-4">Recent Bookings</h2>
          <table className="w-full">
            <thead>
              <tr className="text-left text-xs text-gray-500 uppercase tracking-wider">
                <th className="pb-3 font-medium">ID</th>
                <th className="pb-3 font-medium">Client</th>
                <th className="pb-3 font-medium">Artist</th>
                <th className="pb-3 font-medium">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {recentBookings.map((booking) => (
                <tr key={booking.id} className="text-sm">
                  <td className="py-3 text-gray-700 font-medium">{booking.id}</td>
                  <td className="py-3 text-gray-600">{booking.client}</td>
                  <td className="py-3 text-gray-600">{booking.artist}</td>
                  <td className="py-3">
                    <StatusBadge status={booking.status} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* New Artist Applications */}
        <div className="bg-white rounded-xl p-6 border border-gray-100 shadow-sm">
          <h2 className="text-lg font-bold text-gray-900 mb-4">New Artist Applications</h2>
          <table className="w-full">
            <thead>
              <tr className="text-left text-xs text-gray-500 uppercase tracking-wider">
                <th className="pb-3 font-medium">Name</th>
                <th className="pb-3 font-medium">Category</th>
                <th className="pb-3 font-medium">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {artistApplications.map((app) => (
                <tr key={app.name} className="text-sm">
                  <td className="py-3 text-gray-700 font-medium">{app.name}</td>
                  <td className="py-3 text-gray-600">{app.category}</td>
                  <td className="py-3">
                    <StatusBadge status={app.status} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
