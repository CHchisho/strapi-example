import Link from "next/link";

export function SiteHeader() {
  return (
    <header className="border-b border-black bg-white">
      {/* Logo / company bar */}
      <div className="bg-zinc-300">
        <div className="mx-auto w-full max-w-5xl px-6 py-6">
          <Link href="/" className="text-base font-semibold tracking-tight text-black">
            Kirjoituskonekauppa Pärnänen &amp; Pojat
          </Link>
        </div>
      </div>

      {/* Main nav bar */}
      <div className="border-t border-black bg-zinc-400/40">
        <div className="mx-auto flex w-full max-w-5xl items-center gap-5 px-6 py-3 text-sm">
          <Link href="/palvelut" className="text-black hover:underline">
            Palvelut
          </Link>
          <Link href="/products" className="text-black hover:underline">
            Myytävät kirjoituskoneet
          </Link>
          <Link href="/about" className="text-black hover:underline">
            Tietoa
          </Link>
          <Link href="/contact" className="text-black hover:underline">
            Yhteystiedot
          </Link>
        </div>
      </div>
    </header>
  );
}

