import React from 'react';
import { CheckCircle, AlertTriangle, Info, XCircle, X } from 'lucide-react';
import { useStore } from '../../context/StoreContext';

const iconMap = { success: CheckCircle, error: XCircle, warning: AlertTriangle, info: Info };
const colorMap = {
  success: 'bg-green-50 border-green-200 text-green-800',
  error:   'bg-red-50 border-red-200 text-red-800',
  warning: 'bg-amber-50 border-amber-200 text-amber-800',
  info:    'bg-blue-50 border-blue-200 text-blue-800',
};

export function Toast() {
  const { notifications } = useStore();
  return (
    <div className="fixed bottom-4 right-4 z-[999] space-y-2 pointer-events-none">
      {notifications.slice(0, 4).map(n => {
        const Icon = iconMap[n.type] || Info;
        return (
          <div key={n.id} className={`animate-slide-in flex items-start gap-3 px-4 py-3 rounded-xl border shadow-lg max-w-xs pointer-events-auto ${colorMap[n.type] || colorMap.info}`}>
            <Icon size={18} className="mt-0.5 shrink-0" />
            <p className="text-sm font-medium">{n.msg}</p>
          </div>
        );
      })}
    </div>
  );
}

export function StatCard({ label, value, icon: Icon, trend, trendUp, color = 'green', suffix = '' }) {
  const colors = {
    green: 'bg-green-50 text-green-600',
    blue:  'bg-blue-50 text-blue-600',
    amber: 'bg-amber-50 text-amber-600',
    red:   'bg-red-50 text-red-600',
    purple:'bg-purple-50 text-purple-600',
    indigo:'bg-indigo-50 text-indigo-600',
  };
  return (
    <div className="bg-white rounded-2xl p-5 border border-slate-100 shadow-card hover:shadow-card-hover transition-all group">
      <div className="flex items-start justify-between mb-4">
        <div className={`w-11 h-11 rounded-xl flex items-center justify-center ${colors[color]} group-hover:scale-110 transition-transform`}>
          <Icon size={22} />
        </div>
        {trend && (
          <span className={`text-xs font-bold px-2 py-1 rounded-full ${trendUp !== false ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
            {trendUp !== false ? '↑' : '↓'} {trend}
          </span>
        )}
      </div>
      <p className="text-2xl font-bold text-slate-900">{value}{suffix}</p>
      <p className="text-sm text-slate-500 mt-1">{label}</p>
    </div>
  );
}

export function Badge({ children, color = 'slate' }) {
  const colors = {
    green:  'bg-green-100 text-green-700 border-green-200',
    red:    'bg-red-100 text-red-700 border-red-200',
    amber:  'bg-amber-100 text-amber-700 border-amber-200',
    blue:   'bg-blue-100 text-blue-700 border-blue-200',
    purple: 'bg-purple-100 text-purple-700 border-purple-200',
    slate:  'bg-slate-100 text-slate-600 border-slate-200',
    indigo: 'bg-indigo-100 text-indigo-700 border-indigo-200',
  };
  return (
    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border ${colors[color]}`}>
      {children}
    </span>
  );
}

export function StatusBadge({ status }) {
  const map = {
    'Good':             'green',
    'Available':        'green',
    'Approved':         'green',
    'Delivered':        'green',
    'Completed':        'green',
    'Accepted':         'green',
    'Fully Accepted':   'green',
    'In Progress':      'blue',
    'Out for Delivery': 'blue',
    'Dispatched':       'blue',
    'Sent':             'blue',
    'Packed':           'blue',
    'Pending':          'amber',
    'Order Placed':     'amber',
    'Draft':            'amber',
    'Partial':          'amber',
    'Partially Accepted':'amber',
    'Reserved':         'amber',
    'Low Stock':        'amber',
    'Expiring Soon':    'amber',
    'Rejected':         'red',
    'Failed':           'red',
    'Cancelled':        'red',
    'Out of Stock':     'red',
    'Expired':          'red',
  };
  return <Badge color={map[status] || 'slate'}>{status}</Badge>;
}

export function Modal({ open, onClose, title, children }) {
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" onClick={onClose} />
      <div className="relative bg-white rounded-2xl shadow-xl max-w-lg w-full max-h-[90vh] overflow-y-auto animate-slide-in">
        <div className="flex items-center justify-between p-6 border-b border-slate-100">
          <h2 className="text-lg font-bold text-slate-900">{title}</h2>
          <button onClick={onClose} className="p-2 hover:bg-slate-100 rounded-lg transition-colors">
            <X size={20} className="text-slate-500" />
          </button>
        </div>
        <div className="p-6">{children}</div>
      </div>
    </div>
  );
}

export function EmptyState({ icon: Icon, title, description, action }) {
  return (
    <div className="flex flex-col items-center justify-center py-16 text-center">
      <div className="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center mb-4">
        <Icon size={28} className="text-slate-400" />
      </div>
      <h3 className="text-lg font-bold text-slate-700 mb-2">{title}</h3>
      <p className="text-slate-500 text-sm max-w-xs mb-6">{description}</p>
      {action}
    </div>
  );
}

export function SearchBar({ value, onChange, placeholder = 'Search...' }) {
  return (
    <div className="relative">
      <svg className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-4.35-4.35M17 11A6 6 0 1 1 5 11a6 6 0 0 1 12 0z" />
      </svg>
      <input
        type="text"
        value={value}
        onChange={e => onChange(e.target.value)}
        placeholder={placeholder}
        className="pl-9 pr-4 py-2.5 bg-slate-100 border border-transparent rounded-xl w-full focus:bg-white focus:border-brand-500 focus:ring-2 focus:ring-brand-200 outline-none text-sm transition-all"
      />
    </div>
  );
}

export function Btn({ children, onClick, variant = 'primary', size = 'md', className = '', disabled = false, type = 'button', icon: Icon }) {
  const variants = {
    primary:   'bg-brand-600 text-white hover:bg-brand-700 shadow-brand',
    secondary: 'bg-white text-slate-700 border border-slate-200 hover:bg-slate-50',
    danger:    'bg-red-600 text-white hover:bg-red-700',
    ghost:     'text-slate-600 hover:bg-slate-100',
    outline:   'border border-brand-600 text-brand-600 hover:bg-brand-50',
  };
  const sizes = {
    sm: 'px-3 py-1.5 text-xs',
    md: 'px-4 py-2.5 text-sm',
    lg: 'px-6 py-3 text-base',
  };
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`inline-flex items-center gap-2 font-semibold rounded-xl transition-all ${variants[variant]} ${sizes[size]} ${disabled ? 'opacity-50 cursor-not-allowed' : ''} ${className}`}
    >
      {Icon && <Icon size={size === 'sm' ? 14 : 16} />}
      {children}
    </button>
  );
}

export function Table({ columns, data, onRowClick }) {
  if (!data || data.length === 0) return (
    <div className="text-center py-12 text-slate-400 text-sm">No data to display</div>
  );
  return (
    <div className="overflow-x-auto">
      <table className="w-full text-sm text-left">
        <thead>
          <tr className="border-b border-slate-100 bg-slate-50">
            {columns.map(col => (
              <th key={col.key} className="px-4 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wider whitespace-nowrap">
                {col.label}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-50">
          {data.map((row, i) => (
            <tr
              key={row.id || i}
              onClick={() => onRowClick?.(row)}
              className={`hover:bg-slate-50 transition-colors ${onRowClick ? 'cursor-pointer' : ''}`}
            >
              {columns.map(col => (
                <td key={col.key} className="px-4 py-3 whitespace-nowrap">
                  {col.render ? col.render(row[col.key], row) : row[col.key]}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function ProgressBar({ value, max = 100, color = 'green', label }) {
  const pct = Math.min(100, Math.round((value / max) * 100));
  const colors = { green: 'bg-green-500', blue: 'bg-blue-500', amber: 'bg-amber-500', red: 'bg-red-500' };
  const barColor = pct > 90 ? 'bg-red-500' : pct > 70 ? 'bg-amber-500' : colors[color];
  return (
    <div>
      {label && <div className="flex justify-between text-xs mb-1"><span className="text-slate-600">{label}</span><span className="font-bold text-slate-800">{pct}%</span></div>}
      <div className="w-full bg-slate-100 rounded-full h-2">
        <div className={`${barColor} h-2 rounded-full transition-all duration-500`} style={{ width: `${pct}%` }} />
      </div>
    </div>
  );
}
