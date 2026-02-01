"use client";

export default function StatCard({
  label,
  value,
  trend,
  icon,
}: {
  label: string;
  value: number | string;
  trend?: string;
  icon?: React.ReactNode;
}) {
  return (
    <div className="bg-white rounded-xl border shadow-sm p-6 flex justify-between items-center">
      <div>
        <div className="text-sm text-gray-500">{label}</div>

        <div className="mt-2 text-3xl font-semibold text-gray-900">
          {value}
        </div>

        {trend && (
          <div className="mt-1 text-sm text-green-600">
            ↑ {trend}
          </div>
        )}
      </div>

      {icon && (
        <div className="h-12 w-12 rounded-lg bg-blue-100 text-blue-600 flex items-center justify-center text-xl">
          {icon}
        </div>
      )}
    </div>
  );
}
