import { Josefin_Sans } from "next/font/google";
import "@/app/_styles/globals.css";
import Navigation from "./_components/Navigation";

const josefin = Josefin_Sans({
  subsets: ["latin"],
  display: "swap",
});

export const metadata = {
  title: {
    template: "%s | The Wild Oasis",
    default: "The Wild Oasis",
  },
  description:
    "Luxurious cabin hotel, located in the heart of the Italian Dolomites, surrounded by beautiful mountains and dark forests.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body
        className={`${josefin.className} bg-primary-950 text-primary-100 min-h-screen flex flex-col antialiased`}
      >
        <Navigation />

        <main className="flex-1 px-8 py-12 grid">
          <div className="max-w-7xl mx-auto w-full">{children}</div>
        </main>

        <footer className="border-t border-primary-800 px-8 py-6 text-center text-sm text-primary-400">
          &copy; {new Date().getFullYear()} The Wild Oasis. All rights reserved.
        </footer>
      </body>
    </html>
  );
}
