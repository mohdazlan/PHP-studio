import React, { useState, useRef } from 'react';
import ExerciseCard from '../components/ExerciseCard';
import { useExerciseAttempt } from '../hooks/useExerciseAttempt';
import { formatExercisePrompt } from '../utils/exercisePrompt';

/**
 * CodeMagnets
 *
 * exercise prop shape: see src/data/schema.md
 *
 * Uses HTML5 drag-and-drop + pointer events for touch support.
 * State is managed atomically: a single applyDrop() function updates
 * both poolTokens and slotValues together to avoid stale-state bugs.
 */
export default function CodeMagnets({ exercise, exerciseId, lessonTopic, onComplete }) {
  const { title, instructions, filename, scaffold, slots, pool, hints, solution } = exercise;
  const { attemptCount, recordHintUsed, recordAttempt } = useExerciseAttempt({ exerciseId });

  function shuffleArray(arr) {
    const a = [...arr];
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  const [poolTokens, setPoolTokens] = useState(() => shuffleArray(pool));
  const [slotValues, setSlotValues] = useState(() => Array(slots.length).fill(null));
  const [checked, setChecked] = useState(false);
  const [results, setResults] = useState(null);
  const dragItem = useRef(null); // { from: 'pool'|'slot', index: number, token: string }

  /**
   * applyDrop — single atomic state update for all drag scenarios.
   * Avoids double-setState stale-state bugs by computing next pool + slots
   * synchronously from current values, then setting both at once.
   *
   * Scenarios:
   *   pool → slot          remove from pool, place in slot, return displaced to pool
   *   slot → different slot  clear source slot, place in dest, return displaced to pool
   *   slot → same slot     no-op
   *   slot → pool          clear slot, return to pool
   */
  function applyDrop({ from, fromIndex, token, toSlotIndex }) {
    setPoolTokens((currentPool) => {
      setSlotValues((currentSlots) => {
        const nextSlots = [...currentSlots];
        let nextPool = [...currentPool];

        if (toSlotIndex !== null && toSlotIndex !== undefined) {
          // ── Dropping onto a SLOT ────────────────────────────
          const displaced = nextSlots[toSlotIndex];

          // Place token in destination slot
          nextSlots[toSlotIndex] = token;

          // Clear source slot if dragging slot→slot
          if (from === 'slot' && fromIndex !== toSlotIndex) {
            nextSlots[fromIndex] = null;
          }

          // Remove token from pool if dragging pool→slot
          if (from === 'pool') {
            nextPool = nextPool.filter((_, i) => i !== fromIndex);
          }

          // Return displaced token to pool (after removal to keep indices stable)
          if (displaced) {
            nextPool = [...nextPool, displaced];
          }
        } else {
          // ── Dropping onto the POOL (slot → pool only) ────────
          if (from === 'slot') {
            nextSlots[fromIndex] = null;
            nextPool = [...nextPool, token];
          }
        }

        setPoolTokens(() => nextPool);
        return nextSlots;
      });
      return currentPool; // will be overwritten by inner setPoolTokens
    });

    dragItem.current = null;
    setChecked(false);
    setResults(null);
  }

  // ── Drag source handlers ──────────────────────────────────
  function onDragStartPool(e, token, poolIdx) {
    dragItem.current = { from: 'pool', index: poolIdx, token };
    e.dataTransfer.effectAllowed = 'move';
    e.currentTarget.classList.add('dragging');
  }
  function onDragEndPool(e) {
    e.currentTarget.classList.remove('dragging');
  }

  function onDragStartSlot(e, token, slotIdx) {
    dragItem.current = { from: 'slot', index: slotIdx, token };
    e.dataTransfer.effectAllowed = 'move';
  }

  // ── Drop target handlers ──────────────────────────────────
  function onDropSlot(e, slotIdx) {
    e.preventDefault();
    if (!dragItem.current) return;
    const { from, index, token } = dragItem.current;
    applyDrop({ from, fromIndex: index, token, toSlotIndex: slotIdx });
  }

  function onDropPool(e) {
    e.preventDefault();
    if (!dragItem.current || dragItem.current.from !== 'slot') return;
    const { index, token } = dragItem.current;
    applyDrop({ from: 'slot', fromIndex: index, token, toSlotIndex: null });
  }

  function onDragOver(e) { e.preventDefault(); }

  // ── Touch support via pointer events ─────────────────────
  const touchDrag = useRef(null);

  function onPointerDownToken(e, token, from, index) {
    if (e.pointerType === 'mouse') return;
    e.currentTarget.setPointerCapture(e.pointerId);
    touchDrag.current = { token, from, index };
  }

  function onPointerUpToken(e) {
    if (!touchDrag.current) return;
    const { token, from, index } = touchDrag.current;
    touchDrag.current = null;

    const el = document.elementFromPoint(e.clientX, e.clientY);
    const slotEl = el?.closest('[data-slot-index]');
    const poolEl = el?.closest('[data-pool-drop]');

    if (slotEl) {
      applyDrop({ from, fromIndex: index, token, toSlotIndex: Number(slotEl.dataset.slotIndex) });
    } else if (poolEl && from === 'slot') {
      applyDrop({ from: 'slot', fromIndex: index, token, toSlotIndex: null });
    }
  }

  // ── Check ─────────────────────────────────────────────────
  function handleCheck() {
    const res = slots.map((correct, i) => slotValues[i] === correct);
    const allOk = res.every(Boolean);
    setResults(res);
    setChecked(true);
    recordAttempt({ correct: allOk });
    if (allOk) onComplete?.();
  }

  function handleReset() {
    setPoolTokens(shuffleArray(pool));
    setSlotValues(Array(slots.length).fill(null));
    setChecked(false);
    setResults(null);
  }

  // ── Render scaffold lines ─────────────────────────────────
  // slotCounter is reset each render; renderScaffold() runs synchronously during render
  let slotCounter = 0;
  function renderScaffold() {
    return scaffold.map((line, lineIdx) => {
      const lineNum = lineIdx + 1;

      if (line !== null) {
        return (
          <span key={lineIdx} className="code-line">
            <span className="line-number">{lineNum}</span>
            <span className="line-code">{line}</span>
          </span>
        );
      }

      const si = slotCounter++;
      const val = slotValues[si];
      const slotClass = [
        'magnet-slot',
        val ? 'filled' : '',
        checked && results ? (results[si] ? 'correct' : 'incorrect') : '',
      ].filter(Boolean).join(' ');

      return (
        <span key={lineIdx} className="code-line">
          <span className="line-number">{lineNum}</span>
          <span className="line-code">
            <span
              className={slotClass}
              data-slot-index={si}
              onDragOver={onDragOver}
              onDrop={(e) => onDropSlot(e, si)}
            >
              {val ? (
                <span
                  className="magnet"
                  draggable
                  onDragStart={(e) => onDragStartSlot(e, val, si)}
                  onPointerDown={(e) => onPointerDownToken(e, val, 'slot', si)}
                  onPointerUp={onPointerUpToken}
                  style={{ cursor: 'grab' }}
                >
                  {val}
                </span>
              ) : (
                <span style={{ color: '#666', fontSize: '12px', padding: '0 8px', fontStyle: 'italic' }}>
                  drop here
                </span>
              )}
            </span>
          </span>
        </span>
      );
    });
  }

  const allFilled = slotValues.every((v) => v !== null);
  const allCorrect = checked && results && results.every(Boolean);
  const latestAnswer = slotValues.some((v) => v !== null)
    ? slotValues.map((v, i) => `Slot ${i + 1}: ${v ?? '(empty)'}`).join('; ')
    : '';

  return (
    <ExerciseCard
      type="code-magnets"
      title={title}
      instructions={instructions || 'Drag each code token into the correct slot.'}
      hints={hints}
      solution={allCorrect ? solution : undefined}
      exerciseId={exerciseId}
      lessonTopic={lessonTopic}
      exercisePrompt={formatExercisePrompt(exercise)}
      latestAnswer={latestAnswer}
      attemptCount={attemptCount}
      onAiHintUsed={recordHintUsed}
    >
      {/* Token pool */}
      <div
        className="magnets-pool"
        data-pool-drop="true"
        onDragOver={onDragOver}
        onDrop={onDropPool}
        aria-label="Available tokens — drag into the slots below"
      >
        {poolTokens.length === 0 && (
          <span style={{ color: '#aaa', fontSize: '13px', fontStyle: 'italic' }}>
            All tokens placed
          </span>
        )}
        {poolTokens.map((token, i) => (
          <span
            key={`pool-${i}-${token}`}
            className="magnet"
            draggable
            onDragStart={(e) => onDragStartPool(e, token, i)}
            onDragEnd={onDragEndPool}
            onPointerDown={(e) => onPointerDownToken(e, token, 'pool', i)}
            onPointerUp={onPointerUpToken}
          >
            {token}
          </span>
        ))}
      </div>

      {/* Code scaffold with slots */}
      <div className="code-panel">
        <div className="code-panel-header">
          <div className="code-panel-dots" aria-hidden="true">
            <i /><i /><i />
          </div>
          <span className="code-panel-filename">{filename || 'example.php'}</span>
        </div>
        <pre aria-label="Code scaffold — drag tokens into the empty slots">
          <code>{renderScaffold()}</code>
        </pre>
      </div>

      <div className="exercise-actions">
        <button className="button primary" onClick={handleCheck} disabled={!allFilled}>
          Check
        </button>
        <button className="button outline" onClick={handleReset}>
          Reset
        </button>
      </div>

      {checked && allCorrect && (
        <div className="solution-box" role="status">✓ Perfect! All slots correct.</div>
      )}
      {checked && !allCorrect && (
        <div className="hint-box" role="alert">
          {results.filter(Boolean).length}/{slots.length} correct — wrong slots are highlighted red.
        </div>
      )}
    </ExerciseCard>
  );
}
