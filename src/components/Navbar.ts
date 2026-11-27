export function Navbar(): string {
  return `
    <nav class="w-full border-b border-slate-800 bg-slate-950">
      <div class="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">

        <a href="/" class="text-2xl font-bold text-white">
          Coders<span class="text-blue-500">Club</span>
        </a>

        <div class="hidden items-center gap-8 md:flex">
          <a href="/" class="text-slate-300 hover:text-blue-400">Home</a>
          <a href="/about.html" class="text-slate-300 hover:text-blue-400">About</a>
          <a href="/projects.html" class="text-slate-300 hover:text-blue-400">Projects</a>
          <a href="/events.html" class="text-slate-300 hover:text-blue-400">Events</a>

          <a href="/join.html"
             class="rounded-lg bg-blue-600 px-5 py-2.5 text-white hover:bg-blue-500">
            Join Us
          </a>
        </div>

      </div>
    </nav>
  `;
}
