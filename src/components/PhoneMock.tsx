import { motion } from 'framer-motion';
import { FaTrophy, FaUsers, FaChevronRight } from 'react-icons/fa';

// Sample students, for illustration only.
const students = [
  { rank: 1, name: 'Ada', lp: 940 },
  { rank: 2, name: 'Emeka', lp: 885 },
  { rank: 3, name: 'You', avatar: 'chidi', lp: 820 },
  { rank: 4, name: 'Zainab', lp: 790 },
  { rank: 5, name: 'Tunde', lp: 745 },
];

/** Class Profile's JAMB League screen, redrawn from the mobile app. */
export default function PhoneMock() {
  return (
    <div className="phone" role="img" aria-label="Class Profile's JAMB League screen, shown with sample students">
      <div className="screen" aria-hidden="true">
        <img className="screen-logo" src="/work/classprofile-logo.webp" alt="" />
        <div className="tier">
          <div className="tier-top">
            <span className="tier-icon"><FaTrophy /></span>
            <span className="tier-name"><b>Gold League</b>Rank #3</span>
            <span className="tier-lp"><b>820</b>LP</span>
          </div>
          <div className="bar">
            <motion.i initial={{ width: '20%' }} animate={{ width: '82%' }} transition={{ delay: 0.9, duration: 1.2, ease: 'easeOut' }} />
          </div>
          <span>180 LP to reach Platinum</span>
        </div>
        <div className="squad">
          <span className="squad-icon"><FaUsers /></span>
          <span><b>Study Squads</b>Compete every week</span>
          <FaChevronRight />
        </div>
        {students.map((s) => (
          <div key={s.rank} className={s.name === 'You' ? 'student you' : 'student'}>
            <span>#{s.rank}</span>
            <img src={`/avatars/${s.avatar ?? s.name.toLowerCase()}.svg`} alt="" />
            <b>{s.name}</b>
            <span>{s.lp} LP</span>
          </div>
        ))}
      </div>
    </div>
  );
}
