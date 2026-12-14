import { BadgeCheck } from 'lucide-react'
import { Reveal } from '@/components/reveal'
import { ScrollLitText } from '@/components/scroll-lit-text'
import { ChapterHeading } from './chapter'

const SUPPORTING = [
  {
    name: 'ISO/IEC 27001',
    tag: 'Tata kelola',
    title: 'Sistem manajemen keamanan informasi.',
    body: 'Standar internasional yang memastikan keamanan bukan proyek sesaat, melainkan sistem yang hidup: penilaian risiko berkala, kebijakan terdokumentasi, kontrol akses, manajemen insiden, dan perbaikan berkelanjutan di seluruh organisasi.',
  },
  {
    name: 'SOC 2 Type II',
    tag: 'Bukti operasional',
    title: 'Kontrol yang terbukti bekerja, setiap hari.',
    body: 'Berbeda dengan Type I yang hanya memotret satu momen, audit Type II menguji efektivitas kontrol keamanan, ketersediaan, dan kerahasiaan secara berkelanjutan sepanjang periode observasi oleh auditor independen.',
  },
]

const SYNERGY = [
  {
    label: 'PCI DSS v4.0',
    question: 'Melindungi apa?',
    answer: 'Data pemegang kartu dan setiap sistem yang menyimpan, memproses, atau mentransmisikannya.',
  },
  {
    label: 'ISO/IEC 27001',
    question: 'Mengatur bagaimana?',
    answer: 'Cara organisasi mengidentifikasi risiko, menetapkan kontrol, dan terus memperbaikinya.',
  },
  {
    label: 'SOC 2 Type II',
    question: 'Membuktikan apa?',
    answer: 'Bahwa kontrol tersebut benar-benar berjalan efektif dari waktu ke waktu, bukan sekadar di atas kertas.',
  },
]

export function SecurityCertifications() {
  return (
    <section id="sertifikasi" aria-labelledby="sertifikasi-title" className="scroll-mt-12 border-t border-border">
      <div className="mx-auto flex max-w-5xl flex-col gap-16 px-6 py-28 md:py-40">
        <ScrollLitText
          text="Keamanan bukan fitur yang kami tambahkan di akhir. Ia adalah fondasi tempat setiap baris kode, setiap proses, dan setiap keputusan di CODA dibangun."
          className="font-display text-3xl font-semibold leading-tight tracking-[-0.03em] text-balance md:text-5xl"
        />

        <ChapterHeading
          id="sertifikasi-title"
          eyebrow="Sertifikasi"
          title={
            <>
              Tiga standar global.{' '}
              <span className="text-silver">Satu komitmen tanpa kompromi.</span>
            </>
          }
          lead="CODA memadukan sertifikasi tertinggi industri kartu pembayaran dengan tata kelola keamanan informasi menyeluruh, sehingga perlindungan Anda diverifikasi dari tiga sudut yang berbeda."
        />

        <Reveal
          as="article"
          className="flex flex-col gap-10 rounded-3xl bg-foreground p-8 text-background md:flex-row md:items-end md:justify-between md:p-14"
        >
          <div className="flex flex-col gap-5 md:max-w-md">
            <p className="flex items-center gap-2 text-sm font-semibold text-background/60">
              <BadgeCheck className="size-4" aria-hidden="true" />
              Service Provider
            </p>
            <h3 className="font-display text-3xl font-semibold tracking-[-0.03em] text-balance md:text-4xl">
              PCI DSS Level 1, versi 4.0.
            </h3>
            <p className="leading-relaxed text-background/70 text-pretty">
              Tingkat sertifikasi tertinggi untuk penyedia layanan pembayaran, divalidasi setiap tahun
              oleh Qualified Security Assessor (QSA) independen melalui Report on Compliance (ROC)
              lengkap. Versi 4.0 menghadirkan persyaratan yang lebih ketat untuk autentikasi
              multifaktor, enkripsi, dan pemantauan berkelanjutan.
            </p>
          </div>
          <div className="flex items-end gap-6 md:gap-10" aria-hidden="true">
            <div className="flex flex-col">
              <span className="font-display text-7xl font-semibold leading-none tracking-[-0.05em] md:text-9xl">
                L1
              </span>
              <span className="pt-2 text-sm text-background/60">Level tertinggi</span>
            </div>
            <div className="flex flex-col">
              <span className="font-display text-7xl font-semibold leading-none tracking-[-0.05em] md:text-9xl">
                4.0
              </span>
              <span className="pt-2 text-sm text-background/60">Versi terbaru</span>
            </div>
          </div>
        </Reveal>

        <div className="-mt-12 grid gap-4 md:grid-cols-2">
          {SUPPORTING.map((cert, i) => (
            <Reveal
              as="article"
              key={cert.name}
              delay={i * 110}
              className="flex flex-col gap-6 rounded-3xl bg-graphite p-8 md:p-10"
            >
              <div className="flex items-center justify-between gap-4">
                <p className="font-display text-2xl font-semibold tracking-[-0.025em]">{cert.name}</p>
                <span className="rounded-full bg-foreground/10 px-3 py-1 text-xs font-medium text-silver">
                  {cert.tag}
                </span>
              </div>
              <h3 className="text-lg font-semibold text-balance">{cert.title}</h3>
              <p className="leading-relaxed text-silver text-pretty">{cert.body}</p>
            </Reveal>
          ))}
        </div>

        <Reveal className="flex flex-col gap-8">
          <h3 className="font-display text-2xl font-semibold tracking-[-0.025em] text-balance md:text-3xl">
            Bagaimana ketiganya saling melengkapi.
          </h3>
          <dl className="grid gap-8 md:grid-cols-3">
            {SYNERGY.map((item) => (
              <div key={item.label} className="flex flex-col gap-2 border-t border-border pt-5">
                <dt className="flex flex-col gap-1">
                  <span className="text-sm font-semibold text-link">{item.label}</span>
                  <span className="text-lg font-semibold">{item.question}</span>
                </dt>
                <dd className="leading-relaxed text-silver text-pretty">{item.answer}</dd>
              </div>
            ))}
          </dl>
          <p className="max-w-3xl leading-relaxed text-foreground/85 text-pretty">
            Hasilnya: perlindungan teknis yang spesifik untuk data pembayaran, dibungkus tata kelola
            organisasi yang disiplin, dan dibuktikan secara independen. Bagi bisnis Anda, ini berarti
            uji tuntas vendor yang lebih cepat dan beban kepatuhan yang jauh lebih ringan.
          </p>
        </Reveal>
      </div>
    </section>
  )
}
