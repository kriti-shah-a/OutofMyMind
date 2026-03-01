import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useStorage } from '../hooks/useStorage';
import { useToast } from '../context/ToastContext';
import { BookOpen, Check } from 'lucide-react';
import styles from './ChapterDetail.module.css';

export function ChapterDetail() {
  const { id } = useParams();
  const [chapters] = useStorage('chapters', []);
  const [activeChapterId, setActiveChapterId] = useStorage('activeChapterId', '');
  const [entries] = useStorage('entries', []);
  const toast = useToast();

  const chapter = chapters.find((c) => c.id === id);
  const chapterEntries = entries.filter((e) => e.chapterId === id).sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
  const isActive = activeChapterId === id;

  if (!chapter) {
    return (
      <div className={styles.page}>
        <p>Chapter not found.</p>
        <Link to="/app/chapters">Back to Chapters</Link>
      </div>
    );
  }

  const setAsCurrent = () => {
    setActiveChapterId(id);
    toast.add(`"${chapter.name}" is now your current chapter`);
  };

  return (
    <motion.div
      className={styles.page}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
    >
      <Link to="/app/chapters" className={styles.back}>
        ← Chapters
      </Link>

      <div className={styles.header}>
        <div
          className={styles.colorSticker}
          style={{ backgroundColor: chapter.color || '#F897A8' }}
        />
        <div>
          <h1>{chapter.name}</h1>
          {chapter.startDate && (
            <p className={styles.dates}>
              {chapter.startDate}
              {chapter.endDate ? ` – ${chapter.endDate}` : ' – present'}
            </p>
          )}
        </div>
        {!isActive && (
          <button type="button" className={styles.currentBtn} onClick={setAsCurrent}>
            <Check size={16} /> Set as current chapter
          </button>
        )}
        {isActive && <span className={styles.badge}>Current</span>}
      </div>

      <div className={styles.entryCount}>
        {chapterEntries.length} {chapterEntries.length === 1 ? 'entry' : 'entries'}
      </div>

      <ul className={styles.entryList}>
        {chapterEntries.length === 0 ? (
          <li className={styles.empty}>
            No entries in this chapter yet. New entries will go to your current chapter.
            <Link to="/app/journal/new"> Write one</Link>.
          </li>
        ) : (
          chapterEntries.map((entry) => (
            <li key={entry.id}>
              <Link to={`/app/journal/${entry.id}`} className={styles.entryLink}>
                <BookOpen size={18} />
                <span>{entry.title || 'Untitled'}</span>
                <span className={styles.entryDate}>
                  {new Date(entry.createdAt).toLocaleDateString()}
                </span>
              </Link>
            </li>
          ))
        )}
      </ul>

      <Link to="/app/chapters/new" className={styles.newChapter}>
        Start new chapter
      </Link>
    </motion.div>
  );
}
