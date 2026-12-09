"use client";

export default function Modal({ title, children, close }) {
  return (
    <div className="modal-background">
      <div className="modal-box">
        <button className="close-button" onClick={close}>
          ×
        </button>

        <h2>{title}</h2>

        {children}
      </div>
    </div>
  );
}