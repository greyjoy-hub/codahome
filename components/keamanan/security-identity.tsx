import { Fingerprint, KeyRound, Mail, Smartphone, type LucideIcon } from 'lucide-react'
import { Reveal } from '@/components/reveal'
import { Benefit, ChapterHeading, CheckList } from './chapter'

const ACCOUNT_CONTROLS = [
  'Kata sandi di-hash dengan algoritma modern ber-salt, tidak pernah disimpan dalam bentuk asli.',
  'Pengenalan perangkat dan peringatan instan untuk login dari lokasi atau perangkat baru.',
  'Penguncian otomatis setelah percobaan login gagal berulang, melindungi dari serangan brute force.',
  'Hak akses berbasis peran (RBAC) untuk tim: keuangan, developer, dan admin hanya melihat yang mereka perlukan.',
  'Sesi dengan batas waktu dan kemampuan mencabut akses dari seluruh perangkat dalam satu klik.',
  'Jejak audit lengkap untuk setiap perubahan pengaturan, kunci API, dan rekening tujuan.',
]

const FACTORS: { icon: LucideIcon; name: string; detail: string }[] = [
  { icon: Smartphone, name: 'Aplikasi Authenticator', detail: 'Kode TOTP berbasis waktu yang berganti setiap 30 detik.' },
  { icon: Fingerprint, name: 'Passkey & Biometrik', detail: 'Sidik jari atau wajah melalui standar WebAuthn, tahan phishing.' },
  { icon: KeyRound, name: 'Kunci Keamanan Fisik', detail: 'Perangkat FIDO2 untuk akun dengan hak akses tertinggi.' },
  { icon: Mail, name: 'OTP Cadangan', detail: 'Kode sekali pakai sebagai metode pemulihan yang terkontrol.' },
]

export function SecurityIdentity() {
  return (
    <section id="akun" aria-labelledby="akun-title" className="scroll-mt-12 border-t border-border">
      <div className="mx-auto flex max-w-5xl flex-col gap-16 px-6 py-28 md:py-40">
        <ChapterHeading
          id="akun-title"
          eyebrow="Keamanan Akun & Autentikasi Ganda"
          title={
            <>
              Hanya Anda.{' '}
              <span className="text-silver">Bukan sekadar kata sandi Anda.</span>
            </>
          }
          lead="Kata sandi dapat dicuri. Identitas berlapis tidak. Setiap akun CODA dilindungi oleh kombinasi sesuatu yang Anda ketahui, sesuatu yang Anda miliki, dan siapa diri Anda."
        />
        <div className="grid gap-4 lg:grid-cols-5">
          <Reveal as="article" className="flex flex-col gap-8 rounded-3xl bg-graphite p-8 md:p-10 lg:col-span-3">
            <h3 className="font-display text-3xl font-semibold tracking-[-0.03em] text-balance">
              Akun yang menjaga dirinya sendiri.
            </h3>
            <CheckList items={ACCOUNT_CONTROLS} />
            <Benefit className="mt-auto">
              Akses ke dashboard, dana, dan data pelanggan tetap berada di tangan orang yang tepat,
              bahkan ketika tim Anda terus bertambah.
            </Benefit>
          </Reveal>

          <Reveal
            as="article"
            delay={110}
            className="flex flex-col gap-8 rounded-3xl bg-foreground p-8 text-background md:p-10 lg:col-span-2"
          >
            <div className="flex flex-col gap-3">
              <p className="text-sm font-semibold text-background/60">2FA / MFA</p>
              <h3 className="font-display text-3xl font-semibold tracking-[-0.03em] text-balance">
                Faktor kedua. Pilihan Anda.
              </h3>
            </div>
            <ul className="flex flex-col gap-5">
              {FACTORS.map((factor) => (
                <li key={factor.name} className="flex gap-4">
                  <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-background/10">
                    <factor.icon className="size-5" aria-hidden="true" />
                  </span>
                  <div className="flex flex-col gap-0.5">
                    <p className="font-semibold">{factor.name}</p>
                    <p className="text-sm leading-relaxed text-background/65">{factor.detail}</p>
                  </div>
                </li>
              ))}
            </ul>
            <p className="mt-auto border-t border-background/15 pt-5 text-sm leading-relaxed text-background/70">
              MFA wajib untuk login, penarikan dana, perubahan rekening, dan pembuatan kunci API,
              sejalan dengan persyaratan PCI DSS v4.0.
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
