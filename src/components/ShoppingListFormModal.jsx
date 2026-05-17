import { useState } from "react";

export default function ShoppingListFormModal({
  t,
  mode,
  initialValue = "",
  onSubmit,
  onClose,
}) {
  const [value, setValue] = useState(initialValue);

  function submit(e) {
    e.preventDefault();
    if (!value.trim()) return;
    onSubmit(value);
  }

  return (
    <div className="modal-backdrop">
      <div className="modal">

        <h2>
          {mode === "create" ? t.create : t.rename}
        </h2>

        <form onSubmit={submit}>
          <label>
            {t.listName}
            <input
              value={value}
              onChange={e => setValue(e.target.value)}
              autoFocus
            />
          </label>

          <div className="modal-actions">
            <button type="button" onClick={onClose}>
              {t.cancel}
            </button>

            <button type="submit">
              {t.save}
            </button>
          </div>
        </form>

      </div>
    </div>
  );
}