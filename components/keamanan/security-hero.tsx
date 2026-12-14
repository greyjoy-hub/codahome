import Image from 'next/image'

const BADGES = ['PCI DSS Level 1 · v4.0', 'ISO/IEC 27001', 'SOC 2 Type II']

const JUMP_LINKS = [
  { href: '#sertifikasi', label: 'Sertifikasi' },
  { href: '#dana', label: 'Deposit & Withdraw' },
  { href: '#akun', label: 'Akun & MFA' },
  { href: '#api', label: 'API Payin' },
  { href: '#fds', label: 'Fraud Detection' },
  { href: '#kartu', label: 'Data Kartu' },
  { href: '#alur', label: 'Cara Kerja' },
]

export function SecurityHero() {
  return (
    <section aria-labelledby="keamanan-title" className="relative overflow-hidden pt-12">
      <div className="relative z-10 mx-auto flex max-w-5xl flex-col items-center gap-6 px-6 pt-24 text-center md:pt-36">
        <p className="animate-rise text-base font-semibold text-silver md:text-lg">Keamanan CODA</p>
        <h1
          id="keamanan-title"
          className="animate-rise font-display text-5xl font-semibold leading-[1.02] tracking-[-0.04em] text-balance sm:text-7xl lg:text-8xl"
          style={{ animationDelay: '120ms' }}
        >
          <span className="block">Setiap transaksi.</span>
          <span className="text-chrome block">Dilindungi berlapis.</span>
        </h1>
        <p
          className="animate-rise max-w-2xl text-lg leading-relaxed text-silver text-pretty md:text-xl"
          style={{ animationDelay: '240ms' }}
        >
          Dari deposit pertama hingga penarikan terakhir, CODA mengamankan dana, data, dan identitas
          dengan standar yang sama yang dipercaya oleh institusi keuangan terbesar di dunia.
        </p>
        <ul
          className="animate-rise flex flex-wrap items-center justify-center gap-2 pt-2"
          style={{ animationDelay: '320ms' }}
          aria-label="Sertifikasi keamanan"
        >
          {BADGES.map((badge) => (
            <li
              key={badge}
              className="rounded-full border border-border bg-graphite/60 px-4 py-1.5 text-sm font-medium text-foreground/90 backdrop-blur"
            >
              {badge}
            </li>
          ))}
        </ul>
      </div>

      <div
        className="animate-rise relative mx-auto -mt-6 aspect-[16/10] w-full max-w-6xl md:-mt-16 md:aspect-[16/8]"
        style={{ animationDelay: '420ms' }}
      >
        <Image
          src="/images/keamanan-hero.png"
          alt="Gembok titanium yang dipahat presisi, simbol perlindungan sistem pembayaran CODA"
          fill
          priority
          sizes="(min-width: 1152px) 1152px, 100vw"
          className="animate-float object-contain"
        />
        <div
          className="absolute inset-x-0 bottom-0 h-1/4 bg-gradient-to-t from-background to-transparent"
          aria-hidden="true"
        />
      </div>

      <nav aria-label="Bagian halaman keamanan" className="relative z-10 mx-auto max-w-5xl px-6 pb-16">
        <ul className="flex flex-wrap items-center justify-center gap-x-6 gap-y-3">
          {JUMP_LINKS.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="text-sm text-silver transition-colors hover:text-foreground"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </section>
  )
}
