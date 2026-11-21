import { useEffect } from 'react';

function SuccessPopup({ message, onClose }) {
  useEffect(() => {
    if (!message) return;
    const timer = setTimeout(onClose, 2500);
    return () => clearTimeout(timer);
  }, [message, onClose]);

  if (!message) return null;

  return (
    <div className="popup" role="status">
      ✓ {message}
    </div>
  );
}

export default SuccessPopup;