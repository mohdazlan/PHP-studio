import React, { useState } from 'react';

/**
 * <NarratorVoice name="Aina" emoji="👩‍💻">
 *   "Here's what I saw when I opened the page…"
 * </NarratorVoice>
 *
 * Used for Head First-style conversational narrator intros.
 */
export default function NarratorVoice({ name = 'Narrator', emoji = '🗣', children }) {
  return (
    <div className="narrator">
      <div className="narrator-avatar" aria-hidden="true">
        {emoji}
      </div>
      <div className="narrator-body">
        <div className="narrator-name">{name}</div>
        <div className="narrator-text">{children}</div>
      </div>
    </div>
  );
}
