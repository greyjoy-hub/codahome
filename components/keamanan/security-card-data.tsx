import Image from 'next/image'
import { ArrowRight } from 'lucide-react'
import { Reveal } from '@/components/reveal'
import { Benefit, ChapterHeading } from './chapter'

const PCI_GOALS = [
  { title: 'Jaringan yang aman', body: 'Firewall, segmentasi jaringan, dan konfigurasi sistem yang diperkeras.' },
  { title: 'Perlindungan data akun', body: 'Enkripsi AES-256 saat disimpan dan enkripsi kuat saat ditransmisikan.' },
  { title: 'Manajemen kerentanan', body: 'Patch rutin, pemindaian berkala, dan pengembangan perangkat lunak yang aman.' },
  { title: 'Kontrol akses ketat', body: 'Prinsip need-to-know, identitas unik, dan MFA untuk setiap akses sistem.' },
  { title: 'Pemantauan & pengujian', body: 'Logging terpusat, uji penetrasi, dan deteksi intrusi berkelanjutan.' },
  { title: 'Kebijakan keamanan', body: 'Program keamanan informasi yang terdokumentasi dan dilatih ke seluruh tim.' },
]

const THREEDS_STEPS = [
  {
    title: 'Data dibagikan ke bank penerbit',
    body: 'Lebih dari seratus elemen data transaksi dan perangkat dikirim secara aman melalui protokol EMV 3DS 2.x.',
  },
  {
    title: 'Frictionless untuk transaksi wajar',
    body: 'Jika risiko rendah, bank menyetujui di latar belakang. Pelanggan tidak melihat langkah tambahan apa pun.',
  },
  {
    title: 'Challenge saat diperlukan',
    body: 'Transaksi berisiko meminta verifikasi melalui OTP atau biometrik di aplikasi bank pemegang kartu.',
  },
]

export function SecurityCardData() {
  return (
    <section id="kartu" aria-labelledby="kartu-title" className="scroll-mt-12 border-t border-border">
      <div className="mx-auto flex max-w-5xl flex-col gap-16 px-6 py-28 md:py-40">
        <ChapterHeading
          id="kartu-title"
          eyebrow="PCI DSS · Tokenization · 3D Secure"
          title={
            <>
              Data kartu yang tak pernah{' '}
              <span className="text-silver">benar-benar terlihat.</span>
            </>
          }
          lead="Tiga lapisan perlindungan khusus untuk pembayaran kartu: standar kepatuhan global, penggantian data sensitif dengan token, dan autentikasi langsung oleh bank pemegang kartu."
        />

        <Reveal as="article" className="flex flex-col gap-10 rounded-3xl bg-graphite p-8 md:p-12">
          <div className="flex flex-col gap-3 md:max-w-2xl">
            <p className="text-sm font-semibold text-silver">Kepatuhan Standar Global PCI DSS</p>
            <h3 className="font-display text-3xl font-semibold tracking-[-0.03em] text-balance">
              Enam tujuan. Dua belas persyaratan. Diaudit setiap tahun.
            </h3>
            <p className="leading-relaxed text-silver text-pretty">
              Payment Card Industry Data Security Standard adalah standar yang ditetapkan Visa,
              Mastercard, American Express, Discover, dan JCB. CODA memenuhi seluruh persyaratannya
              pada tingkat Level 1.
            </p>
          </div>
          <ul className="grid gap-x-8 gap-y-6 sm:grid-cols-2 lg:grid-cols-3">
            {PCI_GOALS.map((goal) => (
              <li key={goal.title} className="flex flex-col gap-1 border-t border-border pt-4">
                <p className="font-semibold">{goal.title}</p>
                <p className="text-sm leading-relaxed text-silver">{goal.body}</p>
              </li>
            ))}
          </ul>
          <Benefit>
            Data kartu pelanggan Anda dijaga dengan standar yang sama seperti jaringan kartu global itu
            sendiri.
          </Benefit>
        </Reveal>

        <div className="grid gap-4 lg:grid-cols-2">
          <Reveal as="article" className="relative flex min-h-[36rem] flex-col justify-end gap-6 overflow-hidden rounded-3xl bg-graphite p-8 md:p-10">
            <Image
              src="/images/keamanan-token.png"
              alt=""
              fill
              sizes="(min-width: 1024px) 490px, 100vw"
              className="object-cover object-top"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-graphite via-graphite/85 to-transparent" aria-hidden="true" />
            <div className="relative flex flex-col gap-6">
              <p className="text-sm font-semibold text-silver">Tokenization</p>
              <h3 className="font-display text-3xl font-semibold tracking-[-0.03em] text-balance">
                Nomor kartu diganti token tanpa makna.
              </h3>
              <div className="flex flex-wrap items-center gap-3 font-mono text-sm" aria-label="Contoh: nomor kartu diubah menjadi token">
                <span className="rounded-lg bg-foreground/10 px-3 py-1.5 text-silver line-through decoration-silver/60">
                  4111 •••• •••• 1111
                </span>
                <ArrowRight className="size-4 text-link" aria-hidden="true" />
                <span className="rounded-lg bg-foreground px-3 py-1.5 text-background">tok_8Hx2kQ9a</span>
              </div>
              <p className="leading-relaxed text-silver text-pretty">
                Data kartu asli disimpan di vault terenkripsi dengan Hardware Security Module (HSM).
                Sistem Anda hanya menerima token, yang tidak berguna bagi peretas sekalipun dicuri,
                sekaligus memperkecil cakupan kepatuhan PCI di sisi merchant.
              </p>
              <Benefit>
                Pelanggan dapat menyimpan kartu untuk pembayaran berikutnya tanpa risiko nomor kartunya
                bocor.
              </Benefit>
            </div>
          </Reveal>

          <Reveal as="article" delay={110} className="flex flex-col gap-8 rounded-3xl bg-foreground p-8 text-background md:p-10">
            <div className="flex flex-col gap-3">
              <p className="text-sm font-semibold text-background/60">Protokol 3D Secure 2</p>
              <h3 className="font-display text-3xl font-semibold tracking-[-0.03em] text-balance">
                Bank pemegang kartu ikut menjaga.
              </h3>
            </div>
            <ol className="flex flex-col gap-6">
              {THREEDS_STEPS.map((step, i) => (
                <li key={step.title} className="flex gap-4">
                  <span className="flex size-8 shrink-0 items-center justify-center rounded-full border border-background/20 text-sm font-semibold">
                    {i + 1}
                  </span>
                  <div className="flex flex-col gap-1">
                    <p className="font-semibold">{step.title}</p>
                    <p className="text-sm leading-relaxed text-background/65">{step.body}</p>
                  </div>
                </li>
              ))}
            </ol>
            <div className="mt-auto flex flex-col gap-1.5 border-t border-background/15 pt-5">
              <p className="text-xs font-semibold tracking-wide text-background/60 uppercase">Manfaat bagi pengguna</p>
              <p className="leading-relaxed text-pretty">
                Hanya pemilik kartu yang sah yang dapat bertransaksi. Bagi merchant, transaksi yang
                terautentikasi 3DS umumnya mendapat liability shift atas chargeback penipuan ke bank
                penerbit.
              </p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
