import { FaArrowRight } from 'react-icons/fa';

type Project = {
  title: string;
  description: string;
  tech: string;
  image: string;
  ground: string;
  /** Leave out while a site is offline and the card shows no link. */
  live?: string;
  logo?: boolean;
};

const projects: Project[] = [
  {
    title: 'RosyMax Pharmacy',
    description: 'A pharmacy website with a product catalogue and wholesale supplies.',
    live: 'https://rosymaxpharmacy.com/',
    tech: 'React, Tailwind CSS',
    image: '/work/rosymax.webp',
    ground: '#FFC91F',
  },
  {
    title: 'Highscore EdTech',
    description: 'An education platform focused on academic excellence and student success.',
    // Was https://highscoreedtech.com/ (the domain stopped resolving, checked 28 Dec 2026).
    tech: 'React, Go, PostgreSQL, Tailwind CSS',
    image: '/work/highscore.webp',
    ground: '#7FE0B0',
  },
  {
    title: 'Venny Designo',
    description: 'A creative agency website with smooth animations and a modern design system.',
    live: 'https://venny-designo.netlify.app/',
    tech: 'React, Tailwind CSS, Framer Motion',
    image: '/work/venny.webp',
    ground: '#FFB3A0',
  },
  {
    title: 'JDPC Enugu',
    description:
      'The website of the Justice, Development and Peace Commission, Enugu Diocese, a faith-based NGO working on social justice, good governance and community development.',
    live: 'https://jdpc.netlify.app/',
    tech: 'React, TypeScript, Tailwind CSS, Framer Motion',
    image: '/work/jdpc.webp',
    ground: '#8FD3FF',
    logo: true,
  },
  {
    title: 'Lushosa',
    description: 'An elegant storefront for hair bundles and wigs.',
    live: 'https://lushosafrontend.vercel.app/',
    tech: 'React, TypeScript, Tailwind CSS',
    image: '/work/lushosa.webp',
    ground: '#FFB8DA',
  },
  {
    title: 'Maria Rosa Mystica Parish',
    description: 'The parish website, with events, sermons and community information.',
    // Was https://mariarosamysticaparish.org/ (the domain stopped resolving, checked 28 Dec 2026).
    tech: 'React, Tailwind CSS',
    image: '/work/maria-rosa.webp',
    ground: '#CDBBFF',
  },
];

export default function Projects() {
  return (
    <section id="projects" className="band">
      <div className="wrap">
        <h2>More projects I've designed and built</h2>
        <div className="projects">
          {projects.map((p) => (
            <article key={p.title} style={{ background: p.ground }}>
              <div className={p.logo ? 'shot logo' : 'shot'}>
                <img src={p.image} alt={p.logo ? `${p.title} logo` : `${p.title} website`} loading="lazy" />
              </div>
              <h3>{p.title}</h3>
              <p>{p.description}</p>
              <p className="tech">{p.tech}</p>
              {p.live && (
                <a className="btn btn-ink" href={p.live} target="_blank" rel="noopener noreferrer" aria-label={`Visit the ${p.title} site`}>
                  Visit site <FaArrowRight aria-hidden="true" />
                </a>
              )}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
