import React, { useLayoutEffect, useRef } from 'react';

export function EditorDialog({ onDismiss, children }) {
  const modal = useRef(null);
  useLayoutEffect(() => {
    const element = modal.current;
    element.showModal();
    return () => element.close();
  }, []);
  return <dialog ref={modal} aria-labelledby="caption" onCancel={event => {
    event.preventDefault();
    onDismiss();
  }}>{children}</dialog>;
}

export function Notice({ children }) {
  return <div role="alert" className={children ? 'notice' : undefined}>{children}</div>;
}
