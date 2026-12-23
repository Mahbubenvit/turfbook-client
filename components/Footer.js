import Link from "next/link";
import { Logo } from "./Navbar";

export default function Footer() {
  return (
    <footer id="contact" className="mt-20 scroll-mt-16 bg-navy-900 text-gray-300 print:hidden">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-12 sm:grid-cols-2 lg:grid-cols-4">
        <div className="space-y-3 lg:col-span-2">
          <Link href="/" aria-label="TurfBook home" className="inline-block"><Logo big /></Link>
          <p className="max-w-sm text-sm text-gray-400">Book football, cricket, basketball, tennis and badminton turfs by the hour, and pay online.</p>
        </div>
        <div>
          <p className="mb-3 font-semibold text-white">Navigation</p>
          <ul className="space-y-2 text-sm">
            <li><Link className="hover:text-emerald-500" href="/">Home</Link></li>
            <li><Link className="hover:text-emerald-500" href="/#about">About</Link></li>
            <li><Link className="hover:text-emerald-500" href="/#why">Why us</Link></li>
            <li><Link className="hover:text-emerald-500" href="/#results">Browse turfs</Link></li>
          </ul>
        </div>
        <div>
          <p className="mb-3 font-semibold text-white">Get started</p>
          <ul className="space-y-2 text-sm">
            <li><Link className="hover:text-emerald-500" href="/register">Create a player account</Link></li>
            <li><Link className="hover:text-emerald-500" href="/register?role=owner">Enlist your turf</Link></li>
            <li><Link className="hover:text-emerald-500" href="/login">Log in</Link></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10 py-4 text-center text-xs text-gray-500">© {new Date().getFullYear()} TurfBook. All rights reserved.</div>
    </footer>
  );
}
