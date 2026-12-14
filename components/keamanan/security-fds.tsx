import Image from 'next/image'
import { Reveal } from '@/components/reveal'
import { Benefit, ChapterHeading } from './chapter'

const SIGNALS = [
  { name: 'Sidik jari perangkat', detail: 'Mengenali perangkat yang pernah terlibat penipuan, meski akun berganti.' },
  { name: 'Reputasi IP & geolokasi', detail: 'Mendeteksi proxy, VPN berisiko, dan lokasi yang tidak konsisten.' },
  { name: 'Velocity', detail: 'Menangkap lonjakan transaksi tidak wajar dalam rentang waktu singkat.' },
  { name: 'Biometrik perilaku', detail: 'Pola mengetik, navigasi, dan interaksi yang membedakan manusia dari bot.' },
  { name: 'Analisis jaringan', detail: 'Memetakan keterkaitan akun, kartu, dan perangkat untuk membongkar sindikat.' },
  { name: 'Intelijen BIN & kartu', detail: 'Menilai negara penerbit, jenis kartu, dan riwayat risikonya.' },
]

const DECISIONS = [
  { label: 'Disetujui', share: 'w-[86%]', tone: 'bg-foreground', text: 'Transaksi berisiko rendah diteruskan tanpa hambatan.' },
  { label: 'Ditinjau', share: 'w-[42%]', tone: 'bg-link', text: 'Sinyal ambigu memicu verifikasi tambahan seperti 3D Secure.' },
  { label: 'Diblokir', share: 'w-[14%]', tone: 'bg-destructive', text: 'Pola penipuan yang jelas dihentikan sebelum dana bergerak.' },
]

export function SecurityFds() {
  return (
    <section id="fds" aria-labelledby="fds-title" className="scroll-mt-12 border-t border-border">
      <div className="mx-auto flex max-w-5xl flex-col gap-16 px-6 py-28 md:py-40">
        <ChapterHeading
          id="fds-title"
          eyebrow="Fraud Detection System · AI/ML"
          title={
            <>
              Kecerdasan yang{' '}
              <span className="text-chrome">tidak pernah tidur.</span>
            </>
          }
          lead="Model machine learning CODA menilai setiap transaksi dalam hitungan milidetik, membaca ratusan sinyal sekaligus untuk membedakan pelanggan sungguhan dari penipu, sebelum dana berpindah."
        />

        <Reveal className="relative aspect-[16/9] w-full overflow-hidden rounded-3xl bg-graphite">
          <Image
            src="/images/keamanan-fds.png"
            alt="Chip prosesor dengan sirkuit perak, mewakili mesin AI pendeteksi penipuan"
            fill
            sizes="(min-width: 1024px) 976px, 100vw"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/10 to-transparent" aria-hidden="true" />
          <div className="absolute inset-x-0 bottom-0 flex flex-col gap-2 p-8 md:p-12">
            <p className="text-sm font-semibold text-silver">Skor risiko real-time</p>
            <p className="max-w-lg font-display text-2xl font-semibold tracking-[-0.025em] text-balance md:text-4xl">
              Satu keputusan. Ratusan pertimbangan.
            </p>
          </div>
        </Reveal>

        <div className="grid gap-4 lg:grid-cols-5">
          <Reveal as="article" className="flex flex-col gap-8 rounded-3xl bg-graphite p-8 md:p-10 lg:col-span-3">
            <h3 className="font-display text-2xl font-semibold tracking-[-0.025em] text-balance md:text-3xl">
              Sinyal yang dibaca di setiap transaksi.
            </h3>
            <dl className="grid gap-6 sm:grid-cols-2">
              {SIGNALS.map((signal) => (
                <div key={signal.name} className="flex flex-col gap-1">
                  <dt className="font-semibold">{signal.name}</dt>
                  <dd className="text-sm leading-relaxed text-silver">{signal.detail}</dd>
                </div>
              ))}
            </dl>
          </Reveal>

          <Reveal as="article" delay={110} className="flex flex-col gap-8 rounded-3xl bg-graphite p-8 md:p-10 lg:col-span-2">
            <h3 className="font-display text-2xl font-semibold tracking-[-0.025em] text-balance md:text-3xl">
              Tiga kemungkinan keputusan.
            </h3>
            <ul className="flex flex-col gap-6">
              {DECISIONS.map((d) => (
                <li key={d.label} className="flex flex-col gap-2">
                  <p className="text-sm font-semibold">{d.label}</p>
                  <div className="h-1.5 w-full overflow-hidden rounded-full bg-foreground/10" aria-hidden="true">
                    <div className={`h-full rounded-full ${d.tone} ${d.share}`} />
                  </div>
                  <p className="text-sm leading-relaxed text-silver">{d.text}</p>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>

        <Reveal className="grid gap-8 md:grid-cols-2">
          <p className="leading-relaxed text-foreground/85 text-pretty">
            Model terus belajar dari setiap hasil transaksi, laporan chargeback, dan pola penipuan baru
            di seluruh jaringan CODA lintas negara. Ancaman yang terdeteksi di satu market langsung
            memperkuat perlindungan di market lainnya, dan tim analis risiko memantau anomali selama
            24/7.
          </p>
          <Benefit className="border-t-0 pt-0 md:border-l md:pl-8">
            Pelanggan yang sah membayar tanpa gangguan, sementara bisnis Anda terlindung dari kerugian
            chargeback dan penipuan yang menggerus margin.
          </Benefit>
        </Reveal>
      </div>
    </section>
  )
}
