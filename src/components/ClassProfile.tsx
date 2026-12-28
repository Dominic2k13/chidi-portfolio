import { FaArrowRight, FaCalendarAlt, FaChalkboardTeacher, FaComments, FaGamepad, FaTrophy, FaUsers } from 'react-icons/fa';
import { CLASS_PROFILE } from '../contact';

const features = [
  { icon: FaChalkboardTeacher, title: 'Classrooms', text: 'Tutors run classes with lessons, homework, files, quizzes and Q&A in one place.' },
  { icon: FaTrophy, title: 'JAMB League', text: 'Students earn League Points and climb from Bronze to Diamond.' },
  { icon: FaUsers, title: 'Study Squads', text: 'Friends team up in small squads and compete every week.' },
  { icon: FaGamepad, title: 'Quiz Arena', text: 'Quiz battles turn revision into a game against friends.' },
  { icon: FaComments, title: 'Feed, chat and communities', text: 'Students post, message each other and join their school community.' },
  { icon: FaCalendarAlt, title: 'Study planner', text: 'Exams and study sessions stay on one schedule.' },
];

const stack = [
  { part: 'Web app', tech: 'Next.js, React, Tailwind CSS' },
  { part: 'Mobile app', tech: 'Flutter, Riverpod' },
  { part: 'Backend', tech: 'Go, Gin, PostgreSQL' },
];

export default function ClassProfile() {
  return (
    <section id="class-profile" className="band violet">
      <div className="wrap">
        <div className="split">
          <h2>Class Profile makes studying social.</h2>
          <div>
            <p className="lead">
              Preparing for a big exam alone is hard. Class Profile gives students one place to
              learn from tutors, practise, compete and keep each other going.
            </p>
            <a className="btn btn-yellow" href={CLASS_PROFILE} target="_blank" rel="noopener noreferrer">
              Open classprofile.com.ng <FaArrowRight aria-hidden="true" />
            </a>
          </div>
        </div>
        <ul className="features">
          {features.map((f) => (
            <li key={f.title}>
              <f.icon aria-hidden="true" />
              <h3>{f.title}</h3>
              <p>{f.text}</p>
            </li>
          ))}
        </ul>
        <dl className="stack">
          {stack.map((s) => (
            <div key={s.part}>
              <dt>{s.part}</dt>
              <dd>{s.tech}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
