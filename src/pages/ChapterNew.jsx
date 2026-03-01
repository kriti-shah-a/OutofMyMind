import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useStorage } from '../hooks/useStorage';
import { uid } from '../utils/storage';
import { useToast } from '../context/ToastContext';
import { CHAPTER_COLORS } from '../constants';
import styles from './ChapterNew.module.css';

export function ChapterNew() {
  const [chapters, setChapters] = useStorage('chapters', []);
  const [activeChapterId, setActiveChapterId] = useStorage('activeChapterId', '');
  const [name, setName] = useState('');
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [color, setColor] = useState(CHAPTER_COLORS[0]);
  const navigate = useNavigate();
  const toast = useToast();

  function handleSubmit(e) {
    e.preventDefault();
    const trimmed = name.trim();
    if (!trimmed) {
      toast.add('Please enter a chapter name.', 'error');
      return;
    }
    const newChapter = {
      id: uid(),
      name: trimmed,
      startDate: startDate || null,
      endDate: endDate || null,
      color: color || CHAPTER_COLORS[0],
    };
    setChapters((prev) => [...prev, newChapter]);
    setActiveChapterId(newChapter.id);
    toast.add('New chapter created!');
    navigate(`/app/chapters/${newChapter.id}`);
  }

  return (
    <div className={styles.page}>
      <div className={styles.card}>
        <div className="tape-corner tl" />
        <div className="tape-corner tr" />
        <h1>Start new chapter</h1>
        <form onSubmit={handleSubmit} className={styles.form}>
          <label className={styles.label}>
            Chapter name *
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g. First semester"
              className={styles.input}
              required
            />
          </label>
          <label className={styles.label}>
            Start date
            <input
              type="date"
              value={startDate}
              onChange={(e) => setStartDate(e.target.value)}
              className={styles.input}
            />
          </label>
          <label className={styles.label}>
            End date
            <input
              type="date"
              value={endDate}
              onChange={(e) => setEndDate(e.target.value)}
              className={styles.input}
            />
          </label>
          <label className={styles.label}>
            Color sticker
            <div className={styles.colorRow}>
              {CHAPTER_COLORS.map((c) => (
                <button
                  key={c}
                  type="button"
                  className={`${styles.colorBtn} ${color === c ? styles.colorBtnActive : ''}`}
                  style={{ backgroundColor: c }}
                  onClick={() => setColor(c)}
                  aria-label={`Color ${c}`}
                />
              ))}
            </div>
          </label>
          <div className={styles.actions}>
            <button type="submit" className={styles.submit}>
              Create chapter
            </button>
            <button
              type="button"
              className={styles.cancel}
              onClick={() => navigate('/app/chapters')}
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
