import { Link } from 'react-router-dom'
import MemberSection from '../components/MemberSection'

function Home() {
  return (
    <>
      <section className="mx-auto max-w-7xl px-6 py-24 md:py-36">
        <p className="mb-5 text-xs font-semibold uppercase tracking-[0.3em] text-[#8b2436]">
          Unofficial Indonesian Fanpage
        </p>

        <h1 className="max-w-4xl text-5xl font-semibold leading-tight tracking-tight md:text-7xl">
          Discover the world of{' '}
          <span className="text-[#8b2436]">tripleS.</span>
        </h1>

        <p className="mt-6 max-w-xl text-base leading-8 text-[#777176]">
          Mengenal 24 member, musik, dan universe tripleS
          dalam satu tempat, khusus untuk WAV Indonesia.
        </p>

        <a
          href="#members"
          className="mt-9 inline-flex bg-[#8b2436] px-7 py-4 text-sm font-medium text-white transition hover:bg-[#681a29]"
        >
          Meet the 24 Members →
        </a>
      </section>

      <MemberSection />

      <section className="border-t border-[#e8e1e2] bg-white/60">
        <div className="mx-auto max-w-7xl px-6 py-20">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[#8b2436]">
              About tripleS
            </p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight text-[#292326] md:text-4xl">
              Grup dengan 24 S dan konsep partisipasi penggemar.
            </h2>
            <p className="mt-4 text-sm leading-7 text-[#777176]">
              tripleS adalah proyek girl group dengan 24 member (S1–S24) yang
              bergerak lintas unit (Dimension) dan terhubung dengan konsep
              seperti Gravity, Objekt, dan COSMO. Website ini hadir sebagai
              panduan berbahasa Indonesia untuk WAV maupun pendengar baru.
            </p>
            <Link
              to="/universe"
              className="mt-7 inline-flex border border-[#292326] px-6 py-3 text-xs font-semibold uppercase tracking-[0.18em] text-[#292326] transition hover:border-[#8b2436] hover:bg-[#8b2436] hover:text-white"
            >
              More About →
            </Link>
          </div>
        </div>
      </section>

      <section className="border-t border-[#e8e1e2]">
        <div className="mx-auto max-w-7xl px-6 py-20">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[#8b2436]">
                Latest News
              </p>
              <h2 className="mt-3 text-3xl font-semibold tracking-tight text-[#292326] md:text-4xl">
                Kabar & pembaruan terbaru.
              </h2>
            </div>

            <Link
              to="/news"
              className="w-fit border border-[#e8e1e2] bg-white px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.15em] text-[#292326] transition hover:border-[#8b2436] hover:text-[#8b2436]"
            >
              More News →
            </Link>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            <article className="border border-[#e8e1e2] bg-white p-6">
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#8b2436]">
                Announcement
              </span>
              <h3 className="mt-3 text-lg font-semibold text-[#292326]">
                Arsip Berita Terverifikasi Segera Hadir
              </h3>
              <p className="mt-2 text-sm leading-6 text-[#777176]">
                Seluruh rangkuman berita, event, dan pengumuman resmi akan
                ditampilkan setelah diverifikasi dari sumber resmi.
              </p>
            </article>

            <article className="border border-[#e8e1e2] bg-white p-6">
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#8b2436]">
                Comeback
              </span>
              <h3 className="mt-3 text-lg font-semibold text-[#292326]">
                Jadwal & Ringkasan Rilisan
              </h3>
              <p className="mt-2 text-sm leading-6 text-[#777176]">
                Informasi perilisan grup maupun Dimension akan disusun rapi di
                halaman News dan Music.
              </p>
            </article>

            <article className="border border-[#e8e1e2] bg-white p-6">
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#8b2436]">
                Event
              </span>
              <h3 className="mt-3 text-lg font-semibold text-[#292326]">
                Aktivitas & Penampilan Resmi
              </h3>
              <p className="mt-2 text-sm leading-6 text-[#777176]">
                Catatan kegiatan dan penampilan tripleS akan diperbarui secara
                bertahap dengan tautan rujukan resmi.
              </p>
            </article>
          </div>
        </div>
      </section>

      <section className="border-t border-[#e8e1e2] bg-white/60">
        <div className="mx-auto max-w-7xl px-6 py-20">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[#8b2436]">
                Featured Music
              </p>
              <h2 className="mt-3 text-3xl font-semibold tracking-tight text-[#292326] md:text-4xl">
                Diskografi & rilisan pilihan.
              </h2>
            </div>

            <Link
              to="/music"
              className="w-fit border border-[#e8e1e2] bg-white px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.15em] text-[#292326] transition hover:border-[#8b2436] hover:text-[#8b2436]"
            >
              More Music →
            </Link>
          </div>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            <div className="border border-[#e8e1e2] bg-white p-6">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#777176]">
                Korean Releases
              </p>
              <h3 className="mt-3 text-xl font-semibold text-[#292326]">
                Album & Lagu Korea
              </h3>
              <p className="mt-2 text-sm leading-6 text-[#777176]">
                Katalog album penuh, mini album, dan lagu grup akan dilengkapi
                beserta detail tracklist dan keterlibatan member.
              </p>
            </div>

            <div className="border border-[#e8e1e2] bg-white p-6">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#777176]">
                Unit Releases
              </p>
              <h3 className="mt-3 text-xl font-semibold text-[#292326]">
                Rilisan Dimension / Unit
              </h3>
              <p className="mt-2 text-sm leading-6 text-[#777176]">
                Eksplorasi rilisan unit tripleS dengan informasi member yang
                berpartisipasi di tiap proyek.
              </p>
            </div>

            <div className="border border-[#e8e1e2] bg-white p-6">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#777176]">
                Japanese Releases
              </p>
              <h3 className="mt-3 text-xl font-semibold text-[#292326]">
                Rilisan Jepang
              </h3>
              <p className="mt-2 text-sm leading-6 text-[#777176]">
                Referensi diskografi dan perilisan Jepang tripleS yang disusun
                dengan rujukan informasi resmi.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="border-t border-[#e8e1e2]">
        <div className="mx-auto max-w-7xl px-6 py-20">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-center">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[#8b2436]">
                Explore the Universe
              </p>
              <h2 className="mt-3 text-3xl font-semibold tracking-tight text-[#292326] md:text-4xl">
                Pahami S, Dimension, Gravity, Objekt, dan COSMO.
              </h2>
              <p className="mt-4 text-sm leading-7 text-[#777176]">
                Penjelasan konsep inti tripleS dalam bahasa Indonesia yang
                sederhana agar mudah diikuti sejak awal.
              </p>
            </div>

            <Link
              to="/universe"
              className="w-fit bg-[#8b2436] px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.18em] text-white transition hover:bg-[#681a29]"
            >
              Explore More →
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}

export default Home