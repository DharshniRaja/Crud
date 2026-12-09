import { useEffect, useState } from "react";
import ItemForm from "./components/ItemForm";
import ItemList from "./components/ItemList";
import { getItems, createItem, updateItem, deleteItem } from "./api";

export default function App() {
  const [items, setItems] = useState([]);
  const [editing, setEditing] = useState(null);
  const [error, setError] = useState("");

  const load = async () => {
    try {
      const { data } = await getItems();
      setItems(data);
      setError("");
    } catch {
      setError("Backend not reachable yet (start it on port 5000).");
    }
  };

  useEffect(() => { load(); }, []);

  const handleSubmit = async (form) => {
    try {
      if (editing) await updateItem(editing._id, form);
      else await createItem(form);
      setEditing(null);
      load();
    } catch {
      setError("Save failed.");
    }
  };

  const handleDelete = async (id) => {
    try { await deleteItem(id); load(); } catch { setError("Delete failed."); }
  };

  return (
    <div className="container">
      <h1>Crud Operation</h1>
      {error && <p className="error">{error}</p>}
      <ItemForm onSubmit={handleSubmit} editing={editing} onCancel={() => setEditing(null)} />
      <ItemList items={items} onEdit={setEditing} onDelete={handleDelete} />
    </div>
  );
}
