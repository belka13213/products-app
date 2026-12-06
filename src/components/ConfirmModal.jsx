function ConfirmModal({ text, onConfirm, onCancel }) {
  return (
    <div className="overlay">
      <div className="modal">
        <p>{text}</p>
        <div className="modal-buttons">
          <button onClick={onCancel}>Отмена</button>
          <button className="danger" onClick={onConfirm}>
            Удалить
          </button>
        </div>
      </div>
    </div>
  )
}

export default ConfirmModal