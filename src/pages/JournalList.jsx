import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Star, PlusCircle, ChevronLeft, ChevronRight, PenLine } from 'lucide-react';
import { useStorage } from '../hooks/useStorage';
import styles from './JournalList.module.css';

const ENTRIES_PER_SPREAD = 6;

export function JournalList() {
  const [entries, setEntries] = useStorage('entries', []);
  const [highlights, setHighlights] = useStorage('highlights', []);
  const [spreadIndex, setSpreadIndex] = useState(0);

  const toggleHighlight = (id) => {
    setHighlights((prev) =>
      prev.includes(id) ? prev.filter((h) => h !== id) : [...prev, id]
    );
  };

  const highlightedEntries = entries.filter((e) => highlights.includes(e.id));
  const bannerThree = highlightedEntries.slice(0, 3);
  const sortedEntries = [...entries].sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));

  const totalSpreads = Math.max(1, Math.ceil(sortedEntries.length / ENTRIES_PER_SPREAD));
  const currentSpreadEntries = sortedEntries.slice(
    spreadIndex * ENTRIES_PER_SPREAD,
    (spreadIndex + 1) * ENTRIES_PER_SPREAD
  );

  return (
    <div className={styles.page}>
      <h1>Journal</h1>

      <Link to="/app/journal/new" className={styles.todayCard}>
        <div className={styles.todayCardInner}>
          <PenLine size={28} className={styles.todayIcon} />
          <div>
            <span className={styles.todayLabel}>Today</span>
            <span className={styles.todayHint}>Quick add — tap to write</span>
          </div>
        </div>
      </Link>

      {bannerThree.length > 0 && (
        <section className={styles.banner}>
          <h2 className={styles.bannerTitle}>Highlighted Memories</h2>
          <div className={styles.bannerStrip}>
            {bannerThree.map((entry, i) => (
              <motion.div
                key={entry.id}
                className={styles.polaroid}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.08 }}
              >
                <Link to={`/app/journal/${entry.id}`} className={styles.polaroidLink}>
                  <div className={styles.polaroidFrame}>
                    <p className={styles.polaroidPreview}>
                      {entry.body?.slice(0, 60)}…
                    </p>
                    <span className={styles.polaroidMood}>{entry.mood}</span>
                  </div>
                  <span className={styles.polaroidDate}>
                    {new Date(entry.createdAt).toLocaleDateString()}
                  </span>
                </Link>
                <button
                  type="button"
                  className={styles.unstar}
                  onClick={(e) => {
                    e.preventDefault();
                    toggleHighlight(entry.id);
                  }}
                  aria-label="Remove from highlights"
                >
                  <Star size={14} fill="currentColor" />
                </button>
              </motion.div>
            ))}
          </div>
        </section>
      )}

      <div className={styles.spreadWrap}>
        <div className={styles.spreadBook}>
          <div className={styles.spreadLeftPage}>
            <div className={styles.spreadPaper} />
          </div>
          <div className={styles.spreadRightPage}>
            <div className={styles.spreadContent}>
              {sortedEntries.length === 0 ? (
                <div className={styles.empty}>
                  <p>No entries yet. Start your first one.</p>
                  <Link to="/app/journal/new" className={styles.emptyLink}>
                    Write your first entry
                  </Link>
                </div>
              ) : (
                <>
                  <div className={styles.entryStack}>
                    <AnimatePresence mode="wait">
                      {currentSpreadEntries.map((entry, i) => (
                        <motion.div
                          key={entry.id}
                          className={styles.entryPage}
                          initial={{ opacity: 0, x: 20 }}
                          animate={{ opacity: 1, x: 0 }}
                          exit={{ opacity: 0, x: -20 }}
                          transition={{ duration: 0.2 }}
                        >
                          <Link to={`/app/journal/${entry.id}`} className={styles.entryLink}>
                            <div className={styles.entryHead}>
                              <span className={styles.entryTitle}>
                                {entry.title || 'Untitled'}
                              </span>
                              <span className={styles.entryMood}>{entry.mood}</span>
                            </div>
                            <p className={styles.entryBody}>
                              {entry.body?.slice(0, 100)}
                              {entry.body?.length > 100 ? '…' : ''}
                            </p>
                            <span className={styles.entryDate}>
                              {new Date(entry.createdAt).toLocaleDateString()}
                            </span>
                          </Link>
                          <button
                            type="button"
                            className={styles.starBtn}
                            onClick={(e) => {
                              e.preventDefault();
                              toggleHighlight(entry.id);
                            }}
                            aria-label={highlights.includes(entry.id) ? 'Unhighlight' : 'Highlight'}
                          >
                            <Star
                              size={18}
                              fill={highlights.includes(entry.id) ? 'currentColor' : 'none'}
                            />
                          </button>
                        </motion.div>
                      ))}
                    </AnimatePresence>
                  </div>
                  {totalSpreads > 1 && (
                    <div className={styles.flipNav}>
                      <button
                        type="button"
                        className={styles.flipBtn}
                        disabled={spreadIndex === 0}
                        onClick={() => setSpreadIndex((p) => Math.max(0, p - 1))}
                        aria-label="Previous page"
                      >
                        <ChevronLeft size={20} />
                      </button>
                      <span className={styles.flipLabel}>
                        {spreadIndex + 1} / {totalSpreads}
                      </span>
                      <button
                        type="button"
                        className={styles.flipBtn}
                        disabled={spreadIndex >= totalSpreads - 1}
                        onClick={() => setSpreadIndex((p) => Math.min(totalSpreads - 1, p + 1))}
                        aria-label="Next page"
                      >
                        <ChevronRight size={20} />
                      </button>
                    </div>
                  )}
                </>
              )}
            </div>
          </div>
        </div>
      </div>

      <div className={styles.newWrap}>
        <Link to="/app/journal/new" className={styles.newBtn}>
          <PlusCircle size={20} />
          New entry
        </Link>
      </div>
    </div>
  );
}
