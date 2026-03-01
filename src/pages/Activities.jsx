import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Play, Wind, Star, Heart, Target, Hand, Sun, Anchor, Leaf, ArrowRight, Layers, Pause, Check, MessageCircle } from 'lucide-react';
import { useStorage } from '../hooks/useStorage';
import { useToast } from '../context/ToastContext';
import { ACTIVITIES, ACTIVITY_CATEGORIES } from '../constants';
import styles from './Activities.module.css';

const ICONS = {
  eye: Star,
  target: Target,
  heart: Heart,
  star: Star,
  wind: Wind,
  hand: Hand,
  sun: Sun,
  anchor: Anchor,
  leaf: Leaf,
  'arrow-right': ArrowRight,
  layers: Layers,
  pause: Pause,
  check: Check,
  'message-circle': MessageCircle,
};

function ActivityCard({ activity, completed, onStart }) {
  const Icon = ICONS[activity.icon] || Play;
  return (
    <motion.div
      className={styles.card}
      layout
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      onClick={() => !completed && onStart(activity)}
    >
      <div className="tape-corner tl" />
      <div className="tape-corner tr" />
      <Icon size={22} className={styles.cardIcon} />
      <span className={styles.cardTitle}>{activity.title}</span>
      <span className={styles.cardDuration}>{activity.duration}</span>
      {!completed && (
        <button type="button" className={styles.startBtn} onClick={(e) => { e.stopPropagation(); onStart(activity); }}>
          Start
        </button>
      )}
      {completed && <span className={styles.stamp}>DONE</span>}
    </motion.div>
  );
}

function StepModal({ activity, onComplete, onClose }) {
  const [step, setStep] = useState(0);
  const steps = activity?.steps || [];
  const total = steps.length;
  const isLast = step >= total - 1;

  const handleNext = () => {
    if (isLast) {
      onComplete(activity.id);
      onClose();
    } else {
      setStep((s) => s + 1);
    }
  };

  if (!activity) return null;

  return (
    <motion.div
      className={styles.modalOverlay}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
    >
      <motion.div
        className={styles.modalCard}
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.9, opacity: 0 }}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="tape-corner tl" />
        <div className="tape-corner tr" />
        <div className={styles.progress}>
          <span className={styles.progressText}>{step + 1} / {total}</span>
          <div className={styles.progressBar}>
            <motion.div
              className={styles.progressFill}
              initial={{ width: 0 }}
              animate={{ width: `${((step + 1) / total) * 100}%` }}
              transition={{ duration: 0.3 }}
            />
          </div>
        </div>
        <h3 className={styles.stepTitle}>{activity.title}</h3>
        <p className={styles.stepPrompt}>{steps[step]}</p>
        <div className={styles.stepActions}>
          <button type="button" className={styles.nextBtn} onClick={handleNext}>
            {isLast ? 'Done' : 'Next'}
          </button>
          <button type="button" className={styles.skipBtn} onClick={onClose}>
            Close
          </button>
        </div>
      </motion.div>
    </motion.div>
  );
}

function DoneStamp({ onClose }) {
  return (
    <motion.div
      className={styles.stampOverlay}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
    >
      <motion.div
        className={styles.stampCard}
        initial={{ scale: 0.3, rotate: -15 }}
        animate={{ scale: 1, rotate: 5 }}
        transition={{ type: 'spring', stiffness: 300, damping: 20 }}
      >
        <span className={styles.stampText}>DONE</span>
      </motion.div>
    </motion.div>
  );
}

export function Activities() {
  const [activityHistory, setActivityHistory] = useStorage('activityHistory', []);
  const [activeModal, setActiveModal] = useState(null);
  const [showStamp, setShowStamp] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState(ACTIVITY_CATEGORIES[0]);
  const toast = useToast();

  const completedIds = new Set(activityHistory.map((h) => h.activityId));
  const filtered = ACTIVITIES.filter((a) => a.category === selectedCategory);

  const handleStart = (activity) => {
    setActiveModal(activity);
  };

  const handleComplete = (activityId) => {
    setActivityHistory((prev) => [
      ...prev,
      { activityId, date: new Date().toISOString() },
    ]);
    setActiveModal(null);
    setShowStamp(true);
    toast.add('Activity completed!');
    setTimeout(() => setShowStamp(false), 1200);
  };

  return (
    <div className={styles.page}>
      <h1>Activities</h1>
      <p className={styles.sub}>
        Short prompts to try — pick a category and start when you're ready.
      </p>

      <div className={styles.tabs}>
        {ACTIVITY_CATEGORIES.map((cat) => (
          <button
            key={cat}
            type="button"
            className={`${styles.tab} ${selectedCategory === cat ? styles.tabActive : ''}`}
            onClick={() => setSelectedCategory(cat)}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className={styles.grid}>
        {filtered.map((activity) => (
          <ActivityCard
            key={activity.id}
            activity={activity}
            completed={completedIds.has(activity.id)}
            onStart={handleStart}
          />
        ))}
      </div>

      <AnimatePresence>
        {activeModal && (
          <StepModal
            key={activeModal.id}
            activity={activeModal}
            onComplete={handleComplete}
            onClose={() => setActiveModal(null)}
          />
        )}
        {showStamp && (
          <DoneStamp key="stamp" onClose={() => setShowStamp(false)} />
        )}
      </AnimatePresence>
    </div>
  );
}
