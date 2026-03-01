import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Mail, Lock, Send, ChevronDown } from 'lucide-react';
import { useStorage } from '../hooks/useStorage';
import { uid } from '../utils/storage';
import { useToast } from '../context/ToastContext';
import styles from './FutureMe.module.css';

function MessageCard({ message, onOpen }) {
  const deliverDate = new Date(message.deliverOn);
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  deliverDate.setHours(0, 0, 0, 0);
  const isLocked = deliverDate > today || !message.opened;

  return (
    <motion.div
      className={styles.card}
      layout
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
    >
      <div className="tape-corner tl" />
      <div className="tape-corner tr" />
      {isLocked ? (
        <button
          type="button"
          className={styles.envelope}
          onClick={() => {}}
          disabled
        >
          <div className={styles.seal} />
          <Mail size={32} className={styles.envelopeIcon} />
          <span className={styles.envelopeTitle}>{message.title}</span>
          <span className={styles.envelopeDate}>
            Unlocks {message.deliverOn}
          </span>
        </button>
      ) : message.opened ? (
        <div className={styles.opened}>
          <h3>{message.title}</h3>
          <p className={styles.body}>{message.body}</p>
          <time className={styles.sentDate}>
            Sent {new Date(message.createdAt).toLocaleDateString()} · 
            Delivered {message.deliverOn}
          </time>
        </div>
      ) : (
        <button
          type="button"
          className={styles.envelope}
          onClick={() => onOpen(message.id)}
        >
          <div className={styles.seal} />
          <Mail size={32} className={styles.envelopeIcon} />
          <span className={styles.envelopeTitle}>{message.title}</span>
          <span className={styles.envelopeDate}>Open now</span>
          <ChevronDown size={20} className={styles.openHint} />
        </button>
      )}
    </motion.div>
  );
}

export function FutureMe() {
  const [messages, setMessages] = useStorage('futureMessages', []);
  const [showCompose, setShowCompose] = useState(false);
  const [title, setTitle] = useState('');
  const [body, setBody] = useState('');
  const [deliverOn, setDeliverOn] = useState('');
  const [openingId, setOpeningId] = useState(null);
  const toast = useToast();

  const handleOpen = (id) => {
    setOpeningId(id);
    setTimeout(() => {
      setMessages((prev) =>
        prev.map((m) => (m.id === id ? { ...m, opened: true } : m))
      );
      setOpeningId(null);
    }, 800);
  };

  const handleComposeSubmit = (e) => {
    e.preventDefault();
    const t = title.trim();
    const b = body.trim();
    if (!b) {
      toast.add('Please write a message.', 'error');
      return;
    }
    if (!deliverOn) {
      toast.add('Please pick a delivery date.', 'error');
      return;
    }
    setMessages((prev) => [
      ...prev,
      {
        id: uid(),
        title: t || 'Note to self',
        body: b,
        deliverOn,
        createdAt: new Date().toISOString(),
        opened: false,
      },
    ]);
    setTitle('');
    setBody('');
    setDeliverOn('');
    setShowCompose(false);
    toast.add('Message sent to your future self!');
  };

  const sorted = [...messages].sort(
    (a, b) => new Date(b.createdAt) - new Date(a.createdAt)
  );

  return (
    <div className={styles.page}>
      <h1>Future Me</h1>
      <p className={styles.sub}>
        Write a message and set a date. It stays sealed until then.
      </p>

      <button
        type="button"
        className={styles.composeBtn}
        onClick={() => setShowCompose(true)}
      >
        <Send size={18} /> Compose message
      </button>

      <AnimatePresence>
        {showCompose && (
          <motion.div
            className={styles.composeModal}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setShowCompose(false)}
          >
            <motion.div
              className={styles.composeCard}
              initial={{ scale: 0.95 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.95 }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="tape-corner tl" />
              <div className="tape-corner tr" />
              <h2>Message to future you</h2>
              <form onSubmit={handleComposeSubmit}>
                <label className={styles.label}>
                  Title
                  <input
                    type="text"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    placeholder="Optional title"
                    className={styles.input}
                  />
                </label>
                <label className={styles.label}>
                  Message *
                  <textarea
                    value={body}
                    onChange={(e) => setBody(e.target.value)}
                    placeholder="What do you want to tell yourself?"
                    className={styles.textarea}
                    rows={5}
                    required
                  />
                </label>
                <label className={styles.label}>
                  Deliver on *
                  <input
                    type="date"
                    value={deliverOn}
                    onChange={(e) => setDeliverOn(e.target.value)}
                    className={styles.input}
                    required
                  />
                </label>
                <div className={styles.formActions}>
                  <button type="submit" className={styles.submit}>
                    Seal & send
                  </button>
                  <button
                    type="button"
                    className={styles.cancel}
                    onClick={() => setShowCompose(false)}
                  >
                    Cancel
                  </button>
                </div>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className={styles.list}>
        {sorted.length === 0 ? (
          <div className={styles.empty}>
            <Mail size={48} />
            <p>No messages yet. Write one to your future self.</p>
          </div>
        ) : (
          sorted.map((msg) => (
            <MessageCard
              key={msg.id}
              message={msg}
              onOpen={handleOpen}
            />
          ))
        )}
      </div>

      {openingId && (
        <motion.div
          className={styles.openOverlay}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <span className={styles.openText}>Opening...</span>
        </motion.div>
      )}
    </div>
  );
}
