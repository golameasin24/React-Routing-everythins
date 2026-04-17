import { Link, Outlet, useLocation } from 'react-router-dom'

export default function Contact() {
  const location = useLocation()

  const categories = [
    { name: 'সব পোস্ট', count: 21, link: '.' },
    { name: 'অন্যান্য', count: 16, link: 'other' },
    { name: 'খেলাধুলা', count: 2, link: 'play' },
    { name: 'মতামত', count: 1, link: 'opi' },
    { name: 'ফটো', count: 1, link: 'photo' },
    { name: 'প্রযুক্তি', count: 1, link: 'tec' },
  ]

  return (
    <div className="min-h-screen bg-[#f3f3f6] p-6 md:p-8">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-7 lg:grid-cols-[420px_1fr]">
        <aside className="rounded-[28px] bg-white/70 p-8 shadow-sm ring-1 ring-black/5 backdrop-blur">
          <div className="flex items-center gap-5 px-3 pt-2">
            <div className="flex h-20 w-20 items-center justify-center rounded-full bg-gradient-to-br from-[#6d86f7] to-[#7b52b8] shadow-md">
              <div className="grid grid-cols-3 gap-1.5">
                {Array.from({ length: 9 }).map((_, i) => (
                  <span
                    key={i}
                    className="h-3.5 w-3.5 rounded-[3px] bg-white"
                  />
                ))}
              </div>
            </div>

            <h2 className="text-4xl font-bold tracking-tight text-[#1f1f24]">
              ক্যাটাগরি
            </h2>
          </div>

          <div className="my-10 h-px bg-[#e6e6eb]" />

          <div className="space-y-4">
            {categories.map((item) => {
              const isActive =
                item.link === '.'
                  ? location.pathname === '/contact'
                  : location.pathname === `/contact/${item.link}`

              return (
                <Link
                  key={item.name}
                  to={item.link}
                  className={`flex w-full items-center justify-between rounded-2xl px-4 py-4 text-left transition ${
                    isActive
                      ? 'bg-gradient-to-r from-[#6480ef] to-[#7b58b8] text-white shadow-md'
                      : 'text-[#5c5c63] hover:bg-[#f4f4f8]'
                  }`}
                >
                  <span className="text-[20px] font-medium">{item.name}</span>

                  <span
                    className={`flex h-8 min-w-8 items-center justify-center rounded-full px-2 text-sm font-semibold ${
                      isActive
                        ? 'bg-white/25 text-white'
                        : 'bg-[#ececef] text-[#686872]'
                    }`}
                  >
                    {item.count}
                  </span>
                </Link>
              )
            })}
          </div>

          <div className="mt-10 h-px bg-[#e6e6eb]" />
        </aside>

        <main className="space-y-7">
          <header className="relative overflow-hidden rounded-[28px] bg-[#d8d0c3] shadow-sm ring-1 ring-black/5">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(255,255,255,0.3),transparent_35%),linear-gradient(to_right,rgba(0,0,0,0.06),rgba(0,0,0,0.1))]" />
            <div className="relative px-8 py-10">
              <h1 className="text-center text-3xl font-black text-[#111] md:text-5xl">
                ক্যাটাগরি পেজ
              </h1>
            </div>
          </header>

          <section className="rounded-[28px] bg-white p-6 shadow-sm ring-1 ring-black/5">
            <Outlet />
          </section>
        </main>
      </div>
    </div>
  )
}
