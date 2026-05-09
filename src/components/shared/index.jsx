import { useEffect } from 'react'

export function Toast({ msg, onDone }) {
  useEffect(() => {
    const t = setTimeout(onDone, 3000)
    return () => clearTimeout(t)
  }, [onDone])
  return <div className="toast">✓ &nbsp;{msg}</div>
}

export function Confirm({ msg, onYes, onNo }) {
  return (
    <div className="modal-overlay" onClick={(e) => e.target === e.currentTarget && onNo()}>
      <div className="modal-box modal-sm">
        <div className="modal-head">
          <span className="modal-title">Confirm Action</span>
          <button className="modal-close" onClick={onNo}>×</button>
        </div>
        <div className="modal-body" style={{ fontSize: '.9rem', color: 'var(--steel-l)' }}>{msg}</div>
        <div className="modal-footer">
          <button className="btn btn-ghost btn-sm" onClick={onNo}>Cancel</button>
          <button className="btn btn-danger btn-sm" onClick={onYes}>Yes, Delete</button>
        </div>
      </div>
    </div>
  )
}

export function Modal({ title, onClose, onSave, wide = false, saveLabel = 'Save', children }) {
  return (
    <div className="modal-overlay" onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div className={`modal-box${wide ? ' modal-lg' : ''}`}>
        <div className="modal-head">
          <span className="modal-title">{title}</span>
          <button className="modal-close" onClick={onClose}>×</button>
        </div>
        <div className="modal-body">{children}</div>
        <div className="modal-footer">
          <button className="btn btn-ghost btn-sm" onClick={onClose}>Cancel</button>
          <button className="btn btn-amber btn-sm" onClick={onSave}>{saveLabel}</button>
        </div>
      </div>
    </div>
  )
}
