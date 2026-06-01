import { useView } from '../../context/ViewContext';

export default function ViewToggle() {
  const { viewMode, setViewMode } = useView();

  return (
    <div className="view-toggle-bar">
      <div className="toggle-group">
        <button
          className={`toggle-btn ${viewMode === 'desktop' ? 'active' : ''}`}
          onClick={() => setViewMode('desktop')}
        >
          <span className="toggle-icon">🖥️</span>
          Desktop View
        </button>
        <button
          className={`toggle-btn ${viewMode === 'mobile' ? 'active' : ''}`}
          onClick={() => setViewMode('mobile')}
        >
          <span className="toggle-icon">📱</span>
          Mobile View
        </button>
      </div>
    </div>
  );
}
