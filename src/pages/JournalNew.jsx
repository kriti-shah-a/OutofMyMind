import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useStorage } from '../hooks/useStorage';
import { uid } from '../utils/storage';
import { updateStreakOnNewEntry } from '../utils/streak';
import { useToast } from '../context/ToastContext';
import { PhotoLab } from '../components/PhotoLab';
import { MOODS } from '../constants';
import styles from './JournalNew.module.css';

export function JournalNew() {
  const [chapters] = useStorage('chapters', []);
  const [activeChapterId] = useStorage('activeChapterId', '');
  const [entries, setEntries] = useStorage('entries', []);
  const [title, setTitle] = useState('');
  const [body, setBody] = useState('');
  const [mood, setMood] = useState('');
  const [tags, setTags] = useState('');
  const [photo, setPhoto] = useState(null);
  const navigate = useNavigate();
  const toast = useToast();

  const chapterId = activeChapterId || (chapters[0]?.id ?? null);

  function handleSubmit(e) {
    e.preventDefault();
    const trimmedBody = body.trim();
    if (!trimmedBody) {
      toast.add('Please write something in your entry.', 'error');
      return;
    }
    const entry = {
      id: uid(),
      title: title.trim(),
      body: trimmedBody,
      mood: mood || 'calm',
      tags: tags.trim() ? tags.trim().split(/\s*,\s*/) : [],
      createdAt: new Date().toISOString(),
      chapterId,
      highlighted: false,
      ...(photo && { photo }),
    };
    setEntries((prev) => [entry, ...prev]);
    updateStreakOnNewEntry();
    toast.add('Entry saved!');
    navigate(`/app/journal/${entry.id}`, { replace: true });
  }

  return (
    <motion.div
      className={styles.page}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
    >
      <div className={styles.blankPage}>
        <div className="tape-corner tl" />
        <div className="tape-corner tr" />
        <div className={styles.blankMargin} />
        <form onSubmit={handleSubmit} className={styles.form}>
          <div className={styles.blankTitleRow}>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Title (optional)"
              className={styles.blankTitle}
            />
          </div>
          <PhotoLab photo={photo} onChange={setPhoto} />
          <label className={styles.label}>
            <span className={styles.labelVisuallyHidden}>What's on your mind?</span>
            <textarea
              value={body}
              onChange={(e) => setBody(e.target.value)}
              placeholder=""
              className={`${styles.textarea} ${styles.typewriter}`}
              rows={10}
              required
            />
          </label>
          <label className={styles.label}>
            Mood
            <div className={styles.chips}>
              {MOODS.map((m) => (
                <button
                  key={m}
                  type="button"
                  className={`${styles.chip} ${mood === m ? styles.chipActive : ''}`}
                  onClick={() => setMood(m)}
                >
                  {m}
                </button>
              ))}
            </div>
          </label>
          <label className={styles.label}>
            Tags (comma-separated)
            <input
              type="text"
              value={tags}
              onChange={(e) => setTags(e.target.value)}
              placeholder="e.g. transition, wins"
              className={styles.input}
            />
          </label>
          <div className={styles.actions}>
            <button type="submit" className={styles.submit}>
              Save entry
            </button>
            <button
              type="button"
              className={styles.cancel}
              onClick={() => navigate('/app/journal')}
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </motion.div>
  );
}
