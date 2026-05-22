// ─── Personal Information ─────────────────────────────────────────────────────
export const personalInfo = {
  name: 'Gabriel Louzada',
  title: 'Estudante de Análise e Desenvolvimento de Sistemas',
  tagline: 'Desenvolvedor em Formação',
  about:
    'Engenheiro de Produção em transição para a área de tecnologia, atualmente estudante de Análise e Desenvolvimento de Sistemas na Universidade de Fortaleza. Apaixonado por desenvolvimento web e pela criação de soluções eficientes que unem tecnologia, inovação e impacto real.',
  email: 'gabriellouzada544@gmail.com',
  github: 'https://github.com/gabriellouzada-glitch',
  githubUsername: 'gabriellouzada-glitch',
  location: 'Fortaleza, CE — Brasil',
}

// ─── Skills ───────────────────────────────────────────────────────────────────
export const skills = [
  { name: 'HTML5 & CSS3',           level: 85, icon: 'code'       },
  { name: 'JavaScript',             level: 75, icon: 'zap'        },
  { name: 'Python',                 level: 65, icon: 'cpu'        },
  { name: 'MySQL',                  level: 60, icon: 'database'   },
  { name: 'Git & GitHub',           level: 80, icon: 'gitBranch'  },
  { name: 'Design Responsivo',      level: 80, icon: 'monitor'    },
  { name: 'Lógica de Programação',  level: 85, icon: 'brain'      },
  { name: 'React',                  level: 50, icon: 'layers'     },
]

// ─── Projects ─────────────────────────────────────────────────────────────────
export const projects = [
  {
    id: 1,
    title: 'Portfólio Pessoal',
    description:
      'Site pessoal moderno desenvolvido com React, TailwindCSS e Framer Motion, apresentando uma experiência visual imersiva com animações sofisticadas e design premium.',
    technologies: ['React', 'TailwindCSS', 'Framer Motion', 'Vite'],
    github: 'https://github.com/gabriellouzada-glitch',
    demo: '#',
    featured: true,
    year: 2026,
  },
  {
    id: 2,
    title: 'Tecboard',
    description:
      'Aplicação web interativa para gerenciamento e organização de tarefas e projetos técnicos, com interface limpa e funcionalidades práticas para o dia a dia.',
    technologies: ['HTML5', 'CSS3', 'JavaScript'],
    github: 'https://github.com/gabriellouzada-glitch',
    demo: '#',
    featured: false,
    year: 2025,
  },
  {
    id: 3,
    title: 'Pesquisa Culturama',
    description:
      'Sistema de pesquisa e visualização de dados culturais, permitindo explorar e analisar informações de forma visual e intuitiva com relatórios detalhados.',
    technologies: ['HTML5', 'CSS3', 'JavaScript', 'Python'],
    github: 'https://github.com/gabriellouzada-glitch',
    demo: '#',
    featured: false,
    year: 2025,
  },
]

// ─── Navigation ───────────────────────────────────────────────────────────────
export const navLinks = [
  { label: 'Início',   href: '#home'     },
  { label: 'Sobre',    href: '#about'    },
  { label: 'Skills',   href: '#skills'   },
  { label: 'Projetos', href: '#projects' },
  { label: 'Contato',  href: '#contact'  },
]

// ─── Stats ────────────────────────────────────────────────────────────────────
export const stats = [
  { value: '3+', label: 'Projetos'       },
  { value: '2+', label: 'Anos Estudando' },
  { value: '8+', label: 'Tecnologias'   },
]
