export default function PhoneFrame({ children }) {
  return (
    <div className="phone-frame-container">
      <div className="phone-frame">
        <div className="phone-frame-content mobile-view">
          {children}
        </div>
      </div>
    </div>
  );
}
