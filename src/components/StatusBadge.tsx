interface StatusBadgeProps {
  status: 'Completed' | 'Pending' | 'Active' | 'Inactive' | 'Approved';
}

const statusStyles: Record<string, string> = {
  Completed: 'bg-emerald-100 text-emerald-800',
  Pending: 'bg-amber-100 text-amber-800',
  Active: 'bg-emerald-100 text-emerald-800',
  Inactive: 'bg-gray-200 text-gray-600',
  Approved: 'bg-emerald-100 text-emerald-800',
};

export default function StatusBadge({ status }: StatusBadgeProps) {
  return (
    <span
      className={`inline-block px-3 py-1 rounded-full text-xs font-medium ${statusStyles[status] || 'bg-gray-100 text-gray-600'}`}
    >
      {status}
    </span>
  );
}
