const imageModules = import.meta.glob(
  "../assets/gallery/*.{jpg,jpeg,png,webp}",
  { eager: true },
);

const photos = Object.values(imageModules).map((module) => module.default);

export default function Gallery() {
  return (
    <section className="gallery">
      <h2>Gallery</h2>

      <div className="gallery-grid">
        {photos.map((photo, index) => (
          <img key={index} src={photo} alt={`Gallery photo ${index + 1}`} />
        ))}
      </div>
    </section>
  );
}
