import { useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Star, Pencil, Trash2, ArrowLeft } from 'lucide-react';
import { useStorage } from '../hooks/useStorage';
import { useToast } from '../context/ToastContext';
import { PhotoLab } from '../components/PhotoLab';
import { normalizePhoto, photoStyleToCss } from '../utils/entryPhoto';
import styles from './JournalDetail.module.css';

function EntryPhotoDisplay({ photo, className }) {
  const p = normalizePhoto(photo);
  if (!p?.src) return null;
  const css = photoStyleToCss(p.style);
  const duotone = p.style?.duotone?.enabled;
  return (
    <div className={`${styles.polaroidDisplay} ${className || ''}`}>
      <div className={styles.polaroidPhotoWrap} style={css}>
        <img src={p.src} alt="" />
        <div className={styles.tintOverlay} />
        {duotone && (
          <div
            className={styles.duotoneOverlay}
            style={{
              background: `linear-gradient(180deg, ${p.style.duotone.color1} 0%, ${p.style.duotone.color2} 100%)`,
              mixBlendMode: 'overlay',
              opacity: 0.5,
            }}
          />
        )}
      </div>
      <span className={styles.polaroidSticker}>
        {duotone ? 'Duotone' : 'Blush Tint'}
      </span>
    </div>
  );
}

export function JournalDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [entries, setEntries] = useStorage('entries', []);
  const [highlights, setHighlights] = useStorage('highlights', []);
  const [editing, setEditing] = useState(false);
  const [editTitle, setEditTitle] = useState('');
  const [editBody, setEditBody] = useState('');
  const [editPhoto, setEditPhoto] = useState(null);
  const toast = useToast();

  const entry = entries.find((e) => e.id === id);
  if (!entry) {
    return (
      <div className={styles.page}>
        <p>Entry not found.</p>
        <Link to="/app/journal">Back to Journal</Link>
      </div>
    );
  }

  const isHighlighted = highlights.includes(entry.id);

  const toggleHighlight = () => {
    setHighlights((prev) =>
      prev.includes(entry.id) ? prev.filter((h) => h !== entry.id) : [...prev, entry.id]
    );
    toast.add(isHighlighted ? 'Removed from highlights' : 'Added to highlights');
  };

  const startEdit = () => {
    setEditTitle(entry.title || '');
    setEditBody(entry.body || '');
    setEditPhoto(entry.photo != null ? { ...entry.photo } : null);
    setEditing(true);
  };

  const saveEdit = () => {
    setEntries((prev) =>
      prev.map((e) =>
        e.id === id
          ? { ...e, title: editTitle.trim(), body: editBody.trim(), photo: editPhoto || undefined }
          : e
      )
    );
    setEditing(false);
    toast.add('Entry updated');
  };

  const cancelEdit = () => {
    setEditTitle(entry.title || '');
    setEditBody(entry.body || '');
    setEditPhoto(entry.photo != null ? { ...entry.photo } : null);
    setEditing(false);
  };

  const deleteEntry = () => {
    if (!window.confirm('Delete this entry?')) return;
    setEntries((prev) => prev.filter((e) => e.id !== id));
    setHighlights((prev) => prev.filter((h) => h !== id));
    toast.add('Entry deleted');
    navigate('/app/journal');
  };

  return (
    <motion.div
      className={styles.page}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
    >
      <Link to="/app/journal" className={styles.back}>
        <ArrowLeft size={18} /> Back to journal
      </Link>

      <article className={styles.card}>
        <div className="tape-corner tl" />
        <div className="tape-corner tr" />
        <div className="tape-corner bl" />
        <div className="tape-corner br" />
        {isHighlighted && <div className={styles.bookmark} aria-hidden />}

        <div className={styles.actionsBar}>
          <button
            type="button"
            className={styles.iconBtn}
            onClick={toggleHighlight}
            aria-label={isHighlighted ? 'Unhighlight' : 'Highlight'}
          >
            <Star size={20} fill={isHighlighted ? 'currentColor' : 'none'} />
          </button>
          {!editing && (
            <>
              <button type="button" className={styles.iconBtn} onClick={startEdit}>
                <Pencil size={20} />
              </button>
              <button type="button" className={styles.iconBtn} onClick={deleteEntry}>
                <Trash2 size={20} />
              </button>
            </>
          )}
        </div>

        <AnimatePresence mode="wait">
          {editing ? (
            <motion.div
              key="edit"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className={styles.editForm}
            >
              <input
                value={editTitle}
                onChange={(e) => setEditTitle(e.target.value)}
                placeholder="Title"
                className={styles.editTitle}
              />
              <PhotoLab
                photo={editPhoto}
                onChange={setEditPhoto}
              />
              <textarea
                value={editBody}
                onChange={(e) => setEditBody(e.target.value)}
                className={styles.editBody}
                rows={8}
              />
              <div className={styles.editActions}>
                <button type="button" className={styles.saveBtn} onClick={saveEdit}>
                  Save
                </button>
                <button type="button" className={styles.cancelBtn} onClick={cancelEdit}>
                  Cancel
                </button>
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="view"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <time className={styles.pageDate}>
                {new Date(entry.createdAt).toLocaleDateString(undefined, {
                  weekday: 'short',
                  year: 'numeric',
                  month: 'short',
                  day: 'numeric',
                })}
              </time>
              <h1 className={styles.title}>{entry.title || 'Untitled'}</h1>
              <p className={styles.mood}>{entry.mood}</p>
              {entry.photo?.src && (
                <EntryPhotoDisplay photo={entry.photo} className={styles.entryPhoto} />
              )}
              <div className={styles.body}>{entry.body}</div>
              {entry.tags?.length > 0 && (
                <div className={styles.tags}>
                  {entry.tags.map((t) => (
                    <span key={t} className={styles.tag}>{t}</span>
                  ))}
                </div>
              )}
              <time className={styles.date} style={{ marginTop: '1rem' }}>
                {new Date(entry.createdAt).toLocaleString()}
              </time>
            </motion.div>
          )}
        </AnimatePresence>
      </article>
    </motion.div>
  );
}
