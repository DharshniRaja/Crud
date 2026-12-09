import { useEffect, useState } from "react";

export default function ItemForm({ onSubmit, editing, onCancel }) {
  const [name, setName] = useState("");

  useEffect(() => {
    setName(editing ? editing.name : "");
  }, [editing]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim()) return;
    onSubmit({ name });
    setName("");
  };

  return (
    <form className="form" onSubmit={handleSubmit}>
      <input placeholder="Name" value={name} onChange={(e) => setName(e.target.value)} />
      <button type="submit">{editing ? "Update" : "Add"}</button>
      {editing && <button type="button" className="ghost" onClick={onCancel}>Cancel</button>}
    </form>
  );
}
