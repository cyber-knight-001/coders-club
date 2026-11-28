
export function About(): string {
  return `
    <section id="about" class="bg-slate-900 px-6 py-24">

      <div class="mx-auto max-w-7xl">

        <!-- Section heading -->
        <div class="mx-auto mb-16 max-w-3xl text-center">

          <span class="font-semibold uppercase tracking-widest text-blue-400">
            Who We Are
          </span>

          <h2 class="mt-4 text-3xl font-bold text-white sm:text-4xl">
            More Than Just a
            <span class="text-blue-500">Coding Club</span>
          </h2>

          <p class="mt-6 leading-relaxed text-slate-400">
            CodersClub is a community of passionate individuals
            who believe in the power of technology, collaboration
            and continuous learning.
          </p>

        </div>

        <!-- Mission and vision -->
        <div class="grid gap-8 md:grid-cols-2">

          <div class="rounded-2xl border border-slate-800 bg-slate-950 p-8 transition hover:border-blue-500/50">

            <div class="mb-6 flex h-14 w-14 items-center justify-center rounded-xl bg-blue-500/10 text-2xl">
              🎯
            </div>

            <h3 class="mb-4 text-2xl font-bold text-white">
              Our Mission
            </h3>

            <p class="leading-relaxed text-slate-400">
              To create an environment where developers can
              share knowledge, develop practical skills,
              collaborate on projects and grow together
              through technology.
            </p>

          </div>

          <div class="rounded-2xl border border-slate-800 bg-slate-950 p-8 transition hover:border-blue-500/50">

            <div class="mb-6 flex h-14 w-14 items-center justify-center rounded-xl bg-purple-500/10 text-2xl">
              🚀
            </div>

            <h3 class="mb-4 text-2xl font-bold text-white">
              Our Vision
            </h3>

            <p class="leading-relaxed text-slate-400">
              To become a thriving developer community
              that inspires innovation, encourages
              problem-solving and contributes to the
              advancement of technology.
            </p>

          </div>

        </div>

      </div>

    </section>
  `
}
