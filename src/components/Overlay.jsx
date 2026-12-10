/**
 * Semi-transparent backdrop behind the off-canvas navigation drawer with smooth fade.
 */
export default function Overlay({ isVisible, onClick }) {
  return (
    <div
      className={`drawer-overlay ${isVisible ? 'drawer-overlay--visible' : ''}`}
      onClick={onClick}
      aria-hidden="true"
    />
  );
}
