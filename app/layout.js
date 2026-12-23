import "./globals.css";
import Providers from "./providers";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export const metadata = { title: "TurfBook", description: "Book a turf by the hour" };

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        {/* পেজ আঁকার আগেই saved/system theme বসাই, যাতে সাদা ঝলক না আসে */}
        <script dangerouslySetInnerHTML={{ __html: `try{var t=localStorage.getItem("theme");if(t==="dark"||(!t&&matchMedia("(prefers-color-scheme: dark)").matches))document.documentElement.classList.add("dark")}catch(e){}` }} />
      </head>
      <body className="min-h-screen overflow-x-hidden bg-gray-50 text-gray-900">
        <Providers>
          <Navbar />
          <main className="mx-auto min-h-[70vh] max-w-6xl p-4">{children}</main>
          <Footer />
        </Providers>
      </body>
    </html>
  );
}
