import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { BookOpen, FolderOpen, Leaf, Mail, Flame } from 'lucide-react';
import { useStorage } from '../hooks/useStorage';
import styles from './Dashboard.module.css';

export function Dashboard() {
  useEffect(() => {
    window.dispatchEvent(new Event('oom-check-streak'));
  }, []);
  const [user] = useStorage('user', { displayName: '' });
  const [entries] = useStorage('entries', []);
  const [chapters] = useStorage('chapters', []);
  const [streak] = useStorage('streak', { current: 0, best: 0, lastEntryISO: '' });
  const [futureMessages] = useStorage('futureMessages', []);

  const recentEntries = [...entries].sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt)).slice(0, 3);
  const lockedCount = futureMessages.filter((m) => new Date(m.deliverOn) > new Date()).length;
  const unlockedCount = futureMessages.length - lockedCount;

  return (
    <div className={styles.page}>
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        className={styles.greeting}
      >
        <h1>Hi, {user?.displayName || 'you'}</h1>
        <p className={styles.sub}>Your scrapbook at a glance</p>
      </motion.div>

      <div className={styles.streakCard}>
        <div className="tape-corner tl" />
        <div className="tape-corner tr" />
        <div className={styles.streakContent}>
          <Flame size={28} className={styles.streakIcon} />
          <div>
            <span className={styles.streakNumber}>{streak?.current ?? 0}</span>
            <span className={styles.streakLabel}> day streak</span>
          </div>
          {streak?.best > 0 && (
            <span className={styles.best}>Best: {streak.best}</span>
          )}
        </div>
      </div>

      <div className={styles.grid}>
        <Link to="/app/journal" className={styles.tile}>
          <BookOpen size={32} />
          <span className={styles.tileTitle}>Journal</span>
          <span className={styles.tileCount}>{entries.length} entries</span>
        </Link>
        <Link to="/app/chapters" className={styles.tile}>
          <FolderOpen size={32} />
          <span className={styles.tileTitle}>Chapters</span>
          <span className={styles.tileCount}>{chapters.length} chapters</span>
        </Link>
        <Link to="/app/activities" className={styles.tile}>
          <Leaf size={32} />
          <span className={styles.tileTitle}>Activities</span>
          <span className={styles.tileCount}>Try one</span>
        </Link>
        <Link to="/app/future-me" className={styles.tile}>
          <Mail size={32} />
          <span className={styles.tileTitle}>Future Me</span>
          <span className={styles.tileCount}>
            {lockedCount} sealed · {unlockedCount} opened
          </span>
        </Link>
      </div>

      {recentEntries.length > 0 && (
        <section className={styles.recent}>
          <h2>Recent entries</h2>
          <ul className={styles.recentList}>
            {recentEntries.map((entry) => (
              <li key={entry.id}>
                <Link to={`/app/journal/${entry.id}`} className={styles.recentLink}>
                  <span className={styles.recentTitle}>
                    {entry.title || 'Untitled'} · {entry.mood}
                  </span>
                  <span className={styles.recentDate}>
                    {new Date(entry.createdAt).toLocaleDateString()}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}
    </div>
  );
}
