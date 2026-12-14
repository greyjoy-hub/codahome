import { ArrowDownToLine, ArrowUpFromLine, type LucideIcon } from 'lucide-react'
import { Reveal } from '@/components/reveal'
import { Benefit, ChapterHeading, CheckList } from './chapter'

const FLOWS: { icon: LucideIcon; label: string; title: string; items: string[]; benefit: string }[] = [
  {
    icon: ArrowDownToLine,
    label: 'Keamanan Deposit',
    title: 'Setiap dana masuk, terverifikasi.',
    items: [
      'Nomor Virtual Account dan kode QRIS unik per transaksi, dengan masa berlaku terbatas.',
      'Rekonsiliasi otomatis real-time dengan bank dan e-wallet mitra untuk mencocokkan nominal hingga digit terakhir.',
      'Notifikasi callback ditandatangani secara kriptografis sehingga tidak dapat dipalsukan.',
      'Dana merchant disimpan di rekening terpisah (segregated account), tidak tercampur dengan dana operasional.',
      'Deteksi otomatis atas deposit ganda, nominal tidak sesuai, dan transaksi kedaluwarsa.',
    ],
    benefit:
      'Pelanggan Anda membayar dengan tenang, dan setiap rupiah yang masuk tercatat, tercocokkan, serta terlindungi sejak detik pertama.',
  },
  {
    icon: ArrowUpFromLine,
    label: 'Keamanan Withdraw',
    title: 'Setiap dana keluar, disetujui berlapis.',
    items: [
      'Daftar rekening tujuan terdaftar (whitelist) dengan masa tunggu keamanan untuk setiap rekening baru.',
      'Konfirmasi autentikasi ganda wajib untuk setiap permintaan penarikan.',
      'Alur persetujuan maker-checker: satu orang mengajukan, orang lain yang berwenang menyetujui.',
      'Batas harian dan velocity limit yang dapat dikonfigurasi sesuai profil risiko bisnis.',
      'Penyaringan AML dan daftar sanksi sebelum dana dilepaskan, disertai notifikasi instan.',
    ],
    benefit:
      'Bahkan jika kata sandi bocor, dana tidak dapat dipindahkan tanpa persetujuan berlapis dari orang dan perangkat yang sah.',
  },
]

export function SecurityFunds() {
  return (
    <section id="dana" aria-labelledby="dana-title" className="scroll-mt-12 border-t border-border">
      <div className="mx-auto flex max-w-5xl flex-col gap-16 px-6 py-28 md:py-40">
        <ChapterHeading
          id="dana-title"
          eyebrow="Deposit & Withdraw"
          title={
            <>
              Dana Anda.{' '}
              <span className="text-silver">Selalu di tempat yang benar.</span>
            </>
          }
          lead="Pergerakan uang adalah momen paling sensitif dalam pembayaran. Itulah mengapa setiap arah aliran dana dijaga oleh kontrol yang berbeda dan saling menguatkan."
        />
        <div className="grid gap-4 lg:grid-cols-2">
          {FLOWS.map((flow, i) => (
            <Reveal
              as="article"
              key={flow.label}
              delay={i * 110}
              className="flex flex-col gap-8 rounded-3xl bg-graphite p-8 md:p-10"
            >
              <p className="flex items-center gap-2 text-sm font-semibold text-silver">
                <span className="flex size-8 items-center justify-center rounded-full bg-foreground/10 text-foreground">
                  <flow.icon className="size-4" aria-hidden="true" />
                </span>
                {flow.label}
              </p>
              <h3 className="font-display text-3xl font-semibold tracking-[-0.03em] text-balance">{flow.title}</h3>
              <CheckList items={flow.items} />
              <Benefit className="mt-auto">{flow.benefit}</Benefit>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
