export default function ItemList({ items, onEdit, onDelete }) {
  if (!items.length) return <p className="empty">No items yet. Add one above.</p>;

  return (
    <table>
      <thead>
        <tr><th>#</th><th>Name</th><th>Actions</th></tr>
      </thead>
      <tbody>
        {items.map((item, i) => (
          <tr key={item._id}>
            <td>{i + 1}</td>
            <td>{item.name}</td>
            <td>
              <button onClick={() => onEdit(item)}>Edit</button>
              <button className="danger" onClick={() => onDelete(item._id)}>Delete</button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
