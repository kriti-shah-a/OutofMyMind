import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { PlusCircle, FolderOpen } from 'lucide-react';
import { useStorage } from '../hooks/useStorage';
import styles from './Chapters.module.css';

export function Chapters() {
  const [chapters] = useStorage('chapters', []);
  const [entries] = useStorage('entries', []);

  const withCount = chapters.map((ch) => ({
    ...ch,
    count: entries.filter((e) => e.chapterId === ch.id).length,
  }));

  return (
    <div className={styles.page}>
      <h1>Chapters</h1>
      <p className={styles.sub}>Life phases — assign entries to a chapter</p>

      <div className={styles.grid}>
        {withCount.map((chapter, i) => (
          <motion.div
            key={chapter.id}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.05 }}
          >
            <Link to={`/app/chapters/${chapter.id}`} className={styles.card}>
              <div className="tape-corner tl" />
              <div className="tape-corner tr" />
              <div
                className={styles.colorBar}
                style={{ backgroundColor: chapter.color || '#F897A8' }}
              />
              <FolderOpen size={28} className={styles.icon} />
              <span className={styles.name}>{chapter.name}</span>
              <span className={styles.count}>{chapter.count} entries</span>
            </Link>
          </motion.div>
        ))}
      </div>

      <Link to="/app/chapters/new" className={styles.newChapter}>
        <PlusCircle size={20} />
        Start new chapter
      </Link>
    </div>
  );
}
