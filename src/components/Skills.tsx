import {
  SiReact, SiNextdotjs, SiTypescript, SiTailwindcss, SiJavascript, SiGo, SiPython, SiFlutter, SiDart,
  SiPostgresql, SiGit, SiFigma, SiFirebase, SiSupabase,
} from 'react-icons/si';

const groups = [
  {
    title: 'Web',
    skills: [
      { name: 'React', icon: SiReact },
      { name: 'Next.js', icon: SiNextdotjs },
      { name: 'TypeScript', icon: SiTypescript },
      { name: 'JavaScript', icon: SiJavascript },
      { name: 'Tailwind CSS', icon: SiTailwindcss },
    ],
  },
  {
    title: 'Mobile',
    skills: [
      { name: 'Flutter', icon: SiFlutter },
      { name: 'Dart', icon: SiDart },
    ],
  },
  {
    title: 'Backend and data',
    skills: [
      { name: 'Go', icon: SiGo },
      { name: 'Python', icon: SiPython },
      { name: 'PostgreSQL', icon: SiPostgresql },
      { name: 'Firebase', icon: SiFirebase },
      { name: 'Supabase', icon: SiSupabase },
    ],
  },
  {
    title: 'Design and workflow',
    skills: [
      { name: 'Figma', icon: SiFigma },
      { name: 'Git', icon: SiGit },
    ],
  },
];

export default function Skills() {
  return (
    <section id="skills" className="band green">
      <div className="wrap">
        <h2>What I build with</h2>
        <div className="skills">
          {groups.map((g) => (
            <div key={g.title} className="skill-row">
              <h3>{g.title}</h3>
              <ul>
                {g.skills.map((s) => (
                  <li key={s.name}><s.icon aria-hidden="true" />{s.name}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
