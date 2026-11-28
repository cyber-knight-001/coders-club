export function Hero(): string {
  return `
    <section class="relative overflow-hidden bg-slate-900">

      <div class="mx-auto grid max-w-7xl items-center gap-12 px-6 py-24 md:grid-cols-2 md:py-32">

        <!-- Left content -->
        <div class="space-y-8">

          <span class="inline-flex items-center rounded-full border border-blue-500/30 bg-blue-500/10 px-4 py-2 text-sm text-blue-400">
            Welcome to CodersClub
          </span>

          <h1 class="text-5xl font-bold leading-tight text-white sm:text-5xl lg:text-6xl">
            Where Developers
            <span class="text-blue-500">Connect, Learn</span>
            and Build.
          </h1>

          <p class="max-w-xl text-lg leading-relaxed text-slate-400">
            A community of passionate developers and technology
            enthusiasts working together to learn, create,
            collaborate and innovate.
          </p>

          <div class="flex flex-col gap-4 sm:flex-row">

            <a href="/join.html"
              class="rounded-lg bg-blue-600 px-7 py-3 text-center font-semibold text-white transition hover:bg-blue-500">
              Join Our Community
            </a>

            <a href="/about.html"
              class="rounded-lg border border-slate-700 px-7 py-3 text-center font-semibold text-white transition hover:border-blue-500 hover:text-blue-400">
              Discover More
            </a>

          </div>

          <p class="text-sm font-medium tracking-wider text-slate-500">
            BUILD <span class="text-blue-500">•</span>
            SOLVE <span class="text-blue-500">•</span>
            INNOVATE
          </p>

        </div>

        <!-- Right illustration -->
        <div class="relative">

          <div class="rounded-2xl border border-slate-800 bg-slate-900 p-6 shadow-2xl shadow-blue-950/30">

            <div class="mb-6 flex items-center gap-2">
              <span class="h-3 w-3 rounded-full bg-red-500"></span>
              <span class="h-3 w-3 rounded-full bg-yellow-500"></span>
              <span class="h-3 w-3 rounded-full bg-green-500"></span>

              <span class="ml-3 text-sm text-slate-500">
                codersclub.ts
              </span>
            </div>

            <div class="space-y-4 font-mono text-sm sm:text-base">

              <p class="text-purple-400">
                const <span class="text-blue-400">community</span> = {
              </p>

              <p class="pl-6 text-slate-300">
                name: <span class="text-green-400">'CodersClub'</span>,
              </p>

              <p class="pl-6 text-slate-300">
                passion: <span class="text-green-400">'Technology'</span>,
              </p>

              <p class="pl-6 text-slate-300">
                mission: <span class="text-green-400">'Innovate'</span>
              </p>

              <p class="text-purple-400">};</p>

              <p class="pt-4 text-slate-500">
                // Together we build the future.
              </p>

              <p class="text-blue-400">
                community.connect();
              </p>

            </div>

          </div>

          <div class="absolute -bottom-5 -right-5 -z-10 h-40 w-40 rounded-full bg-blue-600/20 blur-3xl"></div>

        </div>

      </div>

    </section>
  `;
}
