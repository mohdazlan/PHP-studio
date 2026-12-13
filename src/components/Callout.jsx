import React from 'react';

const LABELS = {
  warning: '⚠ Watch Out!',
  tip: '✦ Tip',
  'brain-teaser': '🧠 Brain Teaser',
  'do-this': '▶ Do This Now',
};

/**
 * <Callout type="warning|tip|brain-teaser|do-this">
 *   Content here
 * </Callout>
 */
export default function Callout({ type = 'tip', label, children }) {
  const resolvedLabel = label || LABELS[type] || type;
  return (
    <aside className={`callout ${type}`} role="note">
      <div className="callout-label">{resolvedLabel}</div>
      <div className="callout-body">{children}</div>
    </aside>
  );
}
