export default function Upload({ onUpload }) {
  const pick = (e) => {
    const files = [...e.target.files];
    const imgs = files.map((f) => ({
      id: Date.now() + Math.random(),
      url: URL.createObjectURL(f),
    }));
    onUpload(imgs);
  };

  return (
    <div className="upload">
      <input type="file" multiple accept="image/*" onChange={pick} />
    </div>
  );
}
