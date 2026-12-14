import { Reveal } from '@/components/reveal'
import { ChapterHeading } from './chapter'

const STEPS = [
  { layer: 'Akun & MFA', title: 'Merchant masuk dengan identitas berlapis.', body: 'Kata sandi, perangkat terpercaya, dan faktor kedua memastikan hanya tim yang sah yang mengelola integrasi.' },
  { layer: 'API Payin', title: 'Permintaan pembayaran ditandatangani.', body: 'Server Anda mengirim permintaan terenkripsi TLS dengan tanda tangan HMAC dan idempotency key.' },
  { layer: 'Tokenization', title: 'Data kartu langsung menjadi token.', body: 'Nomor kartu tidak pernah menyentuh sistem Anda. Yang beredar hanyalah token tanpa nilai bagi penyerang.' },
  { layer: 'Fraud Detection', title: 'AI menilai risiko dalam milidetik.', body: 'Ratusan sinyal dianalisis untuk menyetujui, meninjau, atau memblokir transaksi secara otomatis.' },
  { layer: '3D Secure', title: 'Bank memverifikasi pemegang kartu.', body: 'Transaksi wajar lolos tanpa hambatan, transaksi berisiko meminta konfirmasi langsung dari bank.' },
  { layer: 'Deposit', title: 'Dana masuk direkonsiliasi otomatis.', body: 'Pembayaran dicocokkan real-time, dicatat, dan disimpan di rekening terpisah milik merchant.' },
  { layer: 'Withdraw', title: 'Penarikan disetujui berlapis.', body: 'Rekening terdaftar, MFA, dan persetujuan maker-checker menjaga dana hingga tiba di tujuan.' },
]

export function SecurityJourney() {
  return (
    <section id="alur" aria-labelledby="alur-title" className="scroll-mt-12 border-t border-border">
      <div className="mx-auto flex max-w-5xl flex-col gap-16 px-6 py-28 md:py-40">
        <ChapterHeading
          id="alur-title"
          eyebrow="Cara semuanya bekerja bersama"
          title={
            <>
              Satu transaksi.{' '}
              <span className="text-silver">Tujuh pos penjagaan.</span>
            </>
          }
          lead="Setiap lapisan dirancang untuk berdiri sendiri, namun kekuatan sesungguhnya muncul ketika semuanya bekerja bersama. Jika satu lapisan ditembus, lapisan berikutnya sudah menunggu."
        />

        <ol className="relative flex flex-col">
          <span className="absolute top-4 bottom-4 left-4 w-px bg-border md:left-1/2" aria-hidden="true" />
          {STEPS.map((step, i) => (
            <Reveal
              as="li"
              key={step.layer}
              delay={i * 60}
              className={`relative flex gap-6 pb-12 last:pb-0 md:w-1/2 ${
                i % 2 === 0 ? 'md:self-start md:pr-12 md:text-right' : 'md:self-end md:pl-12'
              }`}
            >
              <span
                className={`relative z-10 flex size-8 shrink-0 items-center justify-center rounded-full bg-foreground text-sm font-semibold text-background md:absolute md:top-0 ${
                  i % 2 === 0 ? 'md:-right-4' : 'md:-left-4'
                }`}
              >
                {i + 1}
              </span>
              <div className="flex flex-col gap-2 md:w-full">
                <p className="text-sm font-semibold text-link">{step.layer}</p>
                <h3 className="font-display text-xl font-semibold tracking-[-0.02em] text-balance md:text-2xl">
                  {step.title}
                </h3>
                <p className="leading-relaxed text-silver text-pretty">{step.body}</p>
              </div>
            </Reveal>
          ))}
        </ol>

        <Reveal className="flex flex-col items-center gap-4 rounded-3xl bg-graphite px-8 py-12 text-center md:px-16">
          <p className="text-sm font-semibold text-silver">Fondasi di bawah semuanya</p>
          <p className="max-w-3xl font-display text-2xl font-semibold leading-snug tracking-[-0.025em] text-balance md:text-3xl">
            PCI DSS Level 1 v4.0, ISO/IEC 27001, dan SOC 2 Type II memastikan setiap pos penjagaan
            dirancang, dijalankan, dan diaudit dengan standar tertinggi.
          </p>
        </Reveal>
      </div>
    </section>
  )
}
