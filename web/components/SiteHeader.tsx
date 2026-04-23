import Link from "next/link";

export function SiteHeader() {
  return (
    <header className="border-b border-black/10 bg-white">
      <div className="mx-auto flex w-full max-w-5xl items-center justify-between px-6 py-5">
        <Link href="/" className="font-semibold tracking-tight">
          Kirjoituskonekauppa Pärnänen &amp; Pojat
        </Link>
        <nav className="flex items-center gap-4 text-sm text-zinc-700">
          <Link href="/products" className="hover:text-black">
            Products
          </Link>
          <Link href="/about" className="hover:text-black">
            About
          </Link>
          <Link href="/contact" className="hover:text-black">
            Contact
          </Link>
        </nav>
      </div>
    </header>
  );
}

