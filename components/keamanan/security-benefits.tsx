import { Building2, Code, UserRound, type LucideIcon } from 'lucide-react'
import { Reveal } from '@/components/reveal'
import { ChapterHeading, CheckList } from './chapter'

const AUDIENCES: { icon: LucideIcon; label: string; title: string; items: string[] }[] = [
  {
    icon: Building2,
    label: 'Untuk pemilik bisnis',
    title: 'Fokus pada pertumbuhan, bukan risiko.',
    items: [
      'Kerugian akibat penipuan dan chargeback ditekan sejak awal.',
      'Uji tuntas dan audit vendor lebih cepat dengan sertifikasi yang diakui global.',
      'Beban kepatuhan PCI di sisi Anda berkurang drastis.',
      'Kepercayaan pelanggan meningkat, begitu pula tingkat konversi.',
    ],
  },
  {
    icon: Code,
    label: 'Untuk developer',
    title: 'Aman secara bawaan, mudah diintegrasikan.',
    items: [
      'Tanda tangan HMAC, idempotency, dan webhook terverifikasi sudah standar.',
      'Lingkungan sandbox terpisah untuk menguji tanpa risiko.',
      'Tidak perlu menyimpan atau memproses data kartu mentah.',
      'Rotasi kunci API dan IP whitelisting dari dashboard.',
    ],
  },
  {
    icon: UserRound,
    label: 'Untuk pengguna akhir',
    title: 'Membayar dengan tenang, setiap saat.',
    items: [
      'Data kartu dan identitas tidak pernah terekspos.',
      'Checkout tetap cepat berkat autentikasi berbasis risiko.',
      'Verifikasi langsung dari bank ketika benar-benar dibutuhkan.',
      'Perlindungan aktif terhadap pengambilalihan akun.',
    ],
  },
]

export function SecurityBenefits() {
  return (
    <section aria-labelledby="manfaat-title" className="border-t border-border">
      <div className="mx-auto flex max-w-5xl flex-col gap-16 px-6 py-28 md:py-40">
        <ChapterHeading
          id="manfaat-title"
          eyebrow="Manfaat"
          title={
            <>
              Dibangun untuk semua{' '}
              <span className="text-silver">yang bergantung padanya.</span>
            </>
          }
        />
        <ul className="grid gap-4 md:grid-cols-3">
          {AUDIENCES.map((a, i) => (
            <Reveal as="li" key={a.label} delay={i * 110} className="flex flex-col gap-6 rounded-3xl bg-graphite p-8">
              <p className="flex items-center gap-2 text-sm font-semibold text-silver">
                <span className="flex size-8 items-center justify-center rounded-full bg-foreground/10 text-foreground">
                  <a.icon className="size-4" aria-hidden="true" />
                </span>
                {a.label}
              </p>
              <h3 className="font-display text-2xl font-semibold tracking-[-0.025em] text-balance">{a.title}</h3>
              <CheckList items={a.items} className="text-sm" />
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  )
}
