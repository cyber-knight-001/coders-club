
interface Project {
  id: number
  name: string
  description: string
  technologies: string[]
  category: string
  githubUrl: string
}

const projects: Project[] = [
  {
    id: 1,
    name: 'Student Management System',
    description: 'A system for managing student records, academic information and administrative activities.',
    technologies: ['TypeScript', 'HTML5', 'Tailwind CSS'],
    category: 'Web Development',
    githubUrl: 'https://github.com/'
  },

  {
    id: 2,
    name: 'Developer Portfolio',
    description: 'A personal portfolio website for showcasing programming skills and completed projects.',
    technologies: ['JavaScript', 'CSS', 'HTML5'],
    category: 'Frontend Development',
    githubUrl: 'https://github.com/'
  },

  {
    id: 3,
    name: 'Community Platform',
    description: 'A platform designed to connect developers and encourage collaboration.',
    technologies: ['TypeScript', 'Vite', 'Tailwind CSS'],
    category: 'Community Technology',
    githubUrl: 'https://github.com/'
  },
  {
    id: 4,
    name: 'E-Commerce Platform',
    description: 'A feature-rich e-commerce platform for buying and selling products online.',
    technologies: ['React', 'Node.js', 'MongoDB'],
    category: 'Web Development',
    githubUrl: 'https://github.com/'
  }
]

function renderProject(project: Project): string {
  return `
    <article class="rounded-2xl border border-slate-800 bg-slate-900 p-6 transition duration-300 hover:-translate-y-2 hover:border-blue-500/50">

      <div class="mb-5 flex items-center justify-between">

        <span class="rounded-full bg-blue-500/10 px-3 py-1 text-xs font-medium text-blue-400">
          ${project.category}
        </span>

        <span class="text-2xl text-slate-500">
          &lt;/&gt;
        </span>

      </div>

      <h3 class="mb-3 text-xl font-bold text-white">
        ${project.name}
      </h3>

      <p class="mb-6 min-h-20 leading-relaxed text-slate-400">
        ${project.description}
      </p>

      <div class="mb-6 flex flex-wrap gap-2">

        ${project.technologies.map(technology => `
          <span class="rounded-md bg-slate-800 px-3 py-1 text-xs text-slate-300">
            ${technology}
          </span>
        `).join('')}

      </div>

      <a
        href="${project.githubUrl}"
        target="_blank"
        rel="noopener noreferrer"
        class="inline-flex items-center gap-2 font-medium text-blue-400 hover:text-blue-300"
      >
        View on GitHub →
      </a>

    </article>
  `
}


export function Projects(): string {
  return `
    <section id="projects" class="bg-slate-950 px-6 py-24">

      <div class="mx-auto max-w-7xl">

        <div class="mb-14 text-center">

          <span class="font-semibold uppercase tracking-widest text-blue-400">
            Our Work
          </span>

          <h2 class="mt-4 text-3xl font-bold text-white sm:text-4xl">
            Explore Our
            <span class="text-blue-500">Projects</span>
          </h2>

          <p class="mx-auto mt-5 max-w-2xl leading-relaxed text-slate-400">
            Discover ideas, experiments and solutions
            built by passionate developers.
          </p>

        </div>

        <div class="grid gap-7 sm:grid-cols-2 lg:grid-cols-3">

          ${projects.map(renderProject).join('')}

        </div>

        <div class="mt-14 text-center">

          <a
            href="https://github.com/"
            target="_blank"
            rel="noopener noreferrer"
            class="inline-block rounded-lg border border-slate-700 px-7 py-3 font-semibold text-white transition hover:border-blue-500 hover:text-blue-400"
          >
            Explore More Projects →
          </a>

        </div>

      </div>

    </section>
  `
}
