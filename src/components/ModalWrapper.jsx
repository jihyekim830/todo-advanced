import { useEffect } from 'react';

const ESCAPE = 'escape';

function ModalWrapper({ onClose, children }) {
  useEffect(() => {
    const handler = (e) => {
      if (e.key.toLowerCase() === ESCAPE) onClose();
    };

    window.addEventListener('keydown', handler);

    return () => window.removeEventListener('keydown', handler);
  }, [onClose]);

  return (
    <div className="fixed inset-0 z-50 backdrop-blur-md">
      <div
        className="absolute inset-0 bg-cyan-950 opacity-50"
        onClick={onClose}
      ></div>
      {children}
    </div>
  );
}

export default ModalWrapper;
