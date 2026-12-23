import Link from "next/link";
import { SPORTS, fmtHour } from "@/lib/sports";

export default function TurfCard({ turf }) {
  const sport = SPORTS[turf.sport];
  return (
    <Link href={`/turfs/${turf._id}`}
      className="rise group flex flex-col rounded-2xl border border-gray-100 bg-white p-2.5 shadow-sm transition hover:-translate-y-1.5 hover:border-emerald-300 hover:shadow-xl hover:shadow-orange-500/10">
      <div className="relative h-44 overflow-hidden rounded-xl">
        {turf.imageUrl ? (
          <img src={turf.imageUrl} alt={turf.name} className="h-full w-full object-cover transition duration-500 group-hover:scale-105" />
        ) : (
          <div className={`relative flex h-full items-center justify-center bg-gradient-to-br text-7xl ${sport.gradient}`}><div className="pitch-pattern absolute inset-0" /><span className="relative drop-shadow-lg transition duration-500 group-hover:scale-125">{sport.icon}</span></div>
        )}
        <span className="absolute left-2 top-2 rounded-full bg-white/90 px-2.5 py-1 text-xs font-medium text-neutral-900 backdrop-blur">{sport.icon} {sport.label}</span>
      </div>
      <div className="flex flex-1 flex-col gap-2 p-2">
        <h2 className="truncate text-lg font-semibold">{turf.name}</h2>
        <div className="flex flex-wrap gap-1.5 text-xs text-gray-600">
          <span className="rounded-full bg-gray-100 px-2 py-1">📍 {turf.location}</span>
          <span className="rounded-full bg-gray-100 px-2 py-1">👥 {turf.players || 10} players</span>
          <span className="rounded-full bg-gray-100 px-2 py-1">🕒 {fmtHour(turf.openHour)}-{fmtHour(turf.closeHour)}</span>
        </div>
        <p className="line-clamp-2 min-h-10 text-sm text-gray-500">{turf.description || `Book ${sport.label.toLowerCase()} slots by the hour.`}</p>
        <div className="mt-auto flex items-center justify-between pt-2">
          <p className="font-bold">৳{turf.pricePerHour}<span className="text-xs font-normal text-gray-500">/hr</span></p>
          <span className="rounded-lg bg-gradient-to-r from-emerald-600 to-amber-500 px-4 py-1.5 text-sm font-medium text-white shadow transition group-hover:shadow-md group-hover:shadow-orange-500/40">Book Now →</span>
        </div>
      </div>
    </Link>
  );
}

export const TurfSkeleton = () => (
  <div className="rounded-2xl border border-gray-100 bg-white p-2.5">
    <div className="skeleton h-44" />
    <div className="space-y-3 p-2 pt-4">
      <div className="skeleton h-5 w-2/3" /><div className="skeleton h-4 w-1/2" /><div className="skeleton h-4 w-full" />
    </div>
  </div>
);
