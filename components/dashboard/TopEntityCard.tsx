"use client";

export default function TopEntityCard({
  title,
  name,
  metaLabel,
  metaValue,
}: {
  title: string;
  name: string;
  metaLabel: string;
  metaValue: string | number;
}) {
  return (
    <div className="rounded-xl border border-gray-200 bg-white p-5">
      <div className="text-sm text-gray-500">{title}</div>

      <div className="mt-3 text-lg font-semibold text-gray-900">
        {name}
      </div>

      <div className="mt-1 text-sm text-gray-600">
        {metaLabel}:{" "}
        <span className="font-medium text-gray-900">
          {metaValue}
        </span>
      </div>
    </div>
  );
}
