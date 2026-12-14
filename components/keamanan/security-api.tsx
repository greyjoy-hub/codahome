import { Reveal } from '@/components/reveal'
import { Benefit, ChapterHeading, CheckList } from './chapter'

const API_CONTROLS = [
  'Seluruh lalu lintas dienkripsi dengan TLS 1.2 ke atas, dengan prioritas TLS 1.3. Koneksi tanpa enkripsi ditolak.',
  'Tanda tangan HMAC-SHA256 pada setiap permintaan, dihitung dari isi payload dan stempel waktu.',
  'Proteksi replay attack: permintaan dengan stempel waktu kedaluwarsa otomatis ditolak.',
  'IP whitelisting untuk membatasi asal permintaan hanya dari server Anda.',
  'Kunci API terpisah untuk sandbox dan produksi, dengan rotasi kapan saja tanpa downtime.',
  'Idempotency key untuk mencegah tagihan ganda akibat percobaan ulang jaringan.',
  'Webhook ditandatangani sehingga server Anda dapat memverifikasi setiap notifikasi berasal dari CODA.',
  'Rate limiting dan perlindungan DDoS di lapisan edge.',
]

const HEADERS: [string, string][] = [
  ['X-Coda-Key', 'pk_live_••••••••3f9a'],
  ['X-Coda-Timestamp', '1797284400'],
  ['X-Coda-Signature', 'sha256=8c1f…e27b'],
  ['Idempotency-Key', 'ord_20261215_000981'],
]

export function SecurityApi() {
  return (
    <section id="api" aria-labelledby="api-title" className="scroll-mt-12 border-t border-border">
      <div className="mx-auto flex max-w-5xl flex-col gap-16 px-6 py-28 md:py-40">
        <ChapterHeading
          id="api-title"
          eyebrow="Keamanan API Payin"
          title={
            <>
              Integrasi yang aman{' '}
              <span className="text-silver">sejak baris kode pertama.</span>
            </>
          }
          lead="Bagi developer, keamanan seharusnya tidak menjadi pekerjaan tambahan. API Payin CODA dirancang agar praktik terbaik menjadi perilaku bawaan."
        />
        <div className="grid items-start gap-4 lg:grid-cols-2">
          <Reveal as="article" className="flex flex-col gap-8 rounded-3xl bg-graphite p-8 md:p-10">
            <h3 className="font-display text-3xl font-semibold tracking-[-0.03em] text-balance">
              Setiap permintaan, diautentikasi.
            </h3>
            <CheckList items={API_CONTROLS} />
          </Reveal>

          <Reveal delay={110} className="flex flex-col gap-4 lg:sticky lg:top-24">
            <figure className="overflow-hidden rounded-3xl border border-border bg-graphite/60">
              <div className="flex items-center gap-2 border-b border-border px-5 py-3.5" aria-hidden="true">
                <span className="size-2.5 rounded-full bg-foreground/20" />
                <span className="size-2.5 rounded-full bg-foreground/20" />
                <span className="size-2.5 rounded-full bg-foreground/20" />
              </div>
              <pre className="overflow-x-auto p-6 font-mono text-sm leading-7">
                <code>
                  <span className="text-link">POST</span>
                  <span className="text-foreground"> /v1/payins</span>
                  {'\n'}
                  {HEADERS.map(([key, value]) => (
                    <span key={key}>
                      <span className="text-silver">{key}:</span>{' '}
                      <span className="text-foreground">{value}</span>
                      {'\n'}
                    </span>
                  ))}
                  {'\n'}
                  <span className="text-silver">{'{'}</span>
                  {'\n'}
                  <span className="text-silver">{'  "amount": '}</span>
                  <span className="text-foreground">150000</span>
                  <span className="text-silver">,</span>
                  {'\n'}
                  <span className="text-silver">{'  "currency": '}</span>
                  <span className="text-foreground">{'"IDR"'}</span>
                  <span className="text-silver">,</span>
                  {'\n'}
                  <span className="text-silver">{'  "method": '}</span>
                  <span className="text-foreground">{'"QRIS"'}</span>
                  {'\n'}
                  <span className="text-silver">{'}'}</span>
                </code>
              </pre>
              <figcaption className="border-t border-border px-6 py-4 text-xs leading-relaxed text-silver">
                Contoh ilustratif. Tanda tangan dihitung dari stempel waktu dan isi payload menggunakan
                secret key yang tidak pernah dikirim melalui jaringan.
              </figcaption>
            </figure>
            <Benefit className="rounded-3xl border-t-0 bg-graphite p-8">
              Pelanggan tidak akan ditagih dua kali, dan tidak ada pihak ketiga yang dapat memalsukan
              atau mengubah transaksi di tengah jalan.
            </Benefit>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
