import { Link } from 'react-router'

export default function Custom404Page() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-800 text-white flex items-center justify-center px-6">
      <div className="max-w-3xl w-full grid md:grid-cols-2 gap-8 items-center">
        <div className="space-y-6">
          <div className="inline-flex items-center rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-sm text-slate-200 backdrop-blur">
            Oops! Page not found
          </div>

          <div className="space-y-3">
            <h1 className="text-6xl md:text-7xl font-black tracking-tight">
              404
            </h1>
            <h2 className="text-2xl md:text-4xl font-semibold text-slate-100">
              Looks like this page took a wrong turn.
            </h2>
            <p className="text-slate-300 text-base md:text-lg leading-7 max-w-xl">
              The page you are looking for might have been moved, deleted, or
              never existed. Let’s get you back to somewhere useful.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-3">
            <Link
              to="/"
              className="inline-flex items-center justify-center rounded-2xl bg-white text-slate-900 px-6 py-3 font-semibold shadow-lg hover:scale-[1.02] transition"
            >
              Go Home
            </Link>
            <a
              href="/contact"
              className="inline-flex items-center justify-center rounded-2xl border border-white/15 bg-white/5 px-6 py-3 font-semibold text-white hover:bg-white/10 transition"
            >
              Contact Support
            </a>
          </div>
        </div>

        <div className="relative">
          <div className="absolute inset-0 blur-3xl bg-cyan-500/20 rounded-full" />
          <div className="relative rounded-[2rem] border border-white/10 bg-white/5 backdrop-blur-xl p-8 shadow-2xl">
            <div className="aspect-square rounded-[1.5rem] border border-white/10 bg-gradient-to-br from-cyan-400/10 to-fuchsia-400/10 flex items-center justify-center">
              <div className="text-center space-y-4">
                <div className="mx-auto h-24 w-24 rounded-full bg-white/10 flex items-center justify-center text-4xl">
                  🚧
                </div>
                <p className="text-slate-200 text-lg font-medium">
                  This route is under construction
                </p>
                <p className="text-slate-400 text-sm max-w-xs mx-auto leading-6">
                  Try checking the URL, heading back home, or using the main
                  navigation.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
