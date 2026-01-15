export default function Gallery({ photos, onDelete }) {
  return (
    <div className="gallery">
      {photos.map((p) => (
        <div key={p.id} className="card">
          <img src={p.url} />
          <button onClick={() => onDelete(p.id)}>Delete</button>
        </div>
      ))}
    </div>
  );
}
