import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Leaf } from 'lucide-react';
import { useStorage } from '../hooks/useStorage';
import { useToast } from '../context/ToastContext';
import { GROUND_ACTIVITIES } from '../constants';
import styles from './GroundMe.module.css';

function ActivityCard({ activity, onComplete }) {
  const [activityHistory] = useStorage('activityHistory', []);
  const completed = activityHistory.some((h) => h.activityId === activity.id);
  const [open, setOpen] = useState(false);
  const [checklistValues, setChecklistValues] = useState({});
  const [textValue, setTextValue] = useState('');
  const [timerRunning, setTimerRunning] = useState(false);
  const [timerLeft, setTimerLeft] = useState(activity.type === 'timer' ? activity.duration : 0);

  const handleComplete = () => {
    onComplete(activity.id);
    setOpen(false);
  };

  if (activity.type === 'timer') {
    const startTimer = () => {
      setTimerRunning(true);
      setTimerLeft(activity.duration);
      const start = Date.now();
      const interval = setInterval(() => {
        const elapsed = Math.floor((Date.now() - start) / 1000);
        const left = Math.max(0, activity.duration - elapsed);
        setTimerLeft(left);
        if (left <= 0) {
          clearInterval(interval);
          setTimerRunning(false);
        }
      }, 200);
    };

    return (
      <motion.div
        className={styles.card}
        layout
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        onClick={() => !completed && setOpen(true)}
      >
        <div className="tape-corner tl" />
        <div className="tape-corner tr" />
        <Leaf size={24} className={styles.cardIcon} />
        <span className={styles.cardTitle}>{activity.title}</span>
        {completed && <span className={styles.stamp}>Done</span>}
        <AnimatePresence>
          {open && (
            <motion.div
              className={styles.modal}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className={styles.modalInner}>
                <h3>{activity.title}</h3>
                <div className={styles.timerBox}>
                  {timerRunning ? (
                    <span className={styles.timerNumber}>{timerLeft}s</span>
                  ) : (
                    <button type="button" className={styles.timerStart} onClick={startTimer}>
                      Start {activity.duration}s
                    </button>
                  )}
                </div>
                <div className={styles.modalActions}>
                  <button type="button" className={styles.doneBtn} onClick={handleComplete}>
                    I did it
                  </button>
                  <button type="button" className={styles.closeBtn} onClick={() => setOpen(false)}>
                    Close
                  </button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    );
  }

  if (activity.type === 'checklist') {
    const items = activity.items || [];
    const allDone = items.every((_, i) => checklistValues[i]);
    return (
      <motion.div
        className={styles.card}
        layout
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        onClick={() => !completed && setOpen(true)}
      >
        <div className="tape-corner tl" />
        <div className="tape-corner tr" />
        <Leaf size={24} className={styles.cardIcon} />
        <span className={styles.cardTitle}>{activity.title}</span>
        {completed && <span className={styles.stamp}>Done</span>}
        <AnimatePresence>
          {open && (
            <motion.div
              className={styles.modal}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className={styles.modalInner}>
                <h3>{activity.title}</h3>
                <ul className={styles.checklist}>
                  {items.map((item, i) => (
                    <li key={i}>
                      <label>
                        <input
                          type="checkbox"
                          checked={!!checklistValues[i]}
                          onChange={(e) =>
                            setChecklistValues((prev) => ({ ...prev, [i]: e.target.checked }))
                          }
                        />
                        <input
                          type="text"
                          placeholder={item}
                          className={styles.checklistInput}
                          value={checklistValues[i] ?? ''}
                          onChange={(e) =>
                            setChecklistValues((prev) => ({ ...prev, [i]: e.target.value }))
                          }
                        />
                      </label>
                    </li>
                  ))}
                </ul>
                <div className={styles.modalActions}>
                  <button
                    type="button"
                    className={styles.doneBtn}
                    onClick={handleComplete}
                  >
                    Done
                  </button>
                  <button type="button" className={styles.closeBtn} onClick={() => setOpen(false)}>
                    Close
                  </button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    );
  }

  // text
  return (
    <motion.div
      className={styles.card}
      layout
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      onClick={() => !completed && setOpen(true)}
    >
      <div className="tape-corner tl" />
      <div className="tape-corner tr" />
      <Leaf size={24} className={styles.cardIcon} />
      <span className={styles.cardTitle}>{activity.title}</span>
      {completed && <span className={styles.stamp}>Done</span>}
      <AnimatePresence>
        {open && (
          <motion.div
            className={styles.modal}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className={styles.modalInner}>
              <h3>{activity.title}</h3>
              <textarea
                placeholder={activity.placeholder}
                value={textValue}
                onChange={(e) => setTextValue(e.target.value)}
                className={styles.textInput}
                rows={4}
              />
              <div className={styles.modalActions}>
                <button type="button" className={styles.doneBtn} onClick={handleComplete}>
                  Save
                </button>
                <button type="button" className={styles.closeBtn} onClick={() => setOpen(false)}>
                  Close
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

export function GroundMe() {
  const [activityHistory, setActivityHistory] = useStorage('activityHistory', []);
  const toast = useToast();

  const handleComplete = (activityId) => {
    setActivityHistory((prev) => [
      ...prev,
      { activityId, date: new Date().toISOString() },
    ]);
    toast.add('Activity completed!');
  };

  return (
    <div className={styles.page}>
      <h1>Ground Me</h1>
      <p className={styles.sub}>
        Short grounding activities — no AI, just prompts you can complete anytime.
      </p>
      <div className={styles.grid}>
        {GROUND_ACTIVITIES.map((activity) => (
          <ActivityCard
            key={activity.id}
            activity={activity}
            onComplete={handleComplete}
          />
        ))}
      </div>
    </div>
  );
}
