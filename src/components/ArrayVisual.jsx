import React, { useEffect, useRef } from 'react';

export default function ArrayVisual({ id, title, src, children }) {
  const frame = useRef(null);
  const observer = useRef(null);
  useEffect(() => () => observer.current?.disconnect(), []);

  function fitFrame() {
    const element = frame.current;
    const content = element?.contentDocument?.querySelector('main');
    if (!content) return;
    observer.current?.disconnect();
    observer.current = new ResizeObserver(() => {
      element.style.height = Math.ceil(content.getBoundingClientRect().height) + 4 + 'px';
    });
    observer.current.observe(content);
  }

  return (
    <section id={id} className="array-demo">
      <h3>{title}</h3>
      <p>{children}</p>
      <iframe loading="lazy" className="array-visual" title={title} ref={frame} src={src} onLoad={fitFrame} />
    </section>
  );
}
