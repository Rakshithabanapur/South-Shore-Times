import "./Advertisement.css";

function Advertisement({ image, alt = "Advertisement", variant = "inline" }) {
  return (
    <section
      className={`advertisement-section advertisement-${variant}`}
      aria-label="Advertisement"
    >
      <div className="advertisement">
        <img src={image} alt={alt} />
      </div>
    </section>
  );
}

export default Advertisement;


