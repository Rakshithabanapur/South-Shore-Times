import "./SouthShoreBusiness.css";

import b1 from "../../images/SouthShoreBusiness/b1.avif";
import b2 from "../../images/SouthShoreBusiness/b2.avif";
import b3 from "../../images/SouthShoreBusiness/b3.avif";
import b4 from "../../images/SouthShoreBusiness/b4.avif";

function SouthShoreBusiness() {
  const articles = [
    {
      img: b1,
      title: "Behind the Business: Hale Bone Broth",
    },
    {
      img: b2,
      title:
        "South Shore Chamber Celebrates Community with Launch of New Award",
    },
    {
      img: b3,
      title:
        "What No One Tells You About Photography and Your Small Business",
    },
    {
      img: b4,
      title: "Bringing Healthcare and Higher Education Together",
    },
    {
      img: b1,
      title: "Behind the Business: Elliott Physical Therapy",
    },
    {
      img: b1,
      title: "Behind the Business: Girl Gang Association",
    },
  ];

  return (
    <section className="business-section">
      <div className="business-container">
        {/* HEADER */}
        <header className="business-header">
          <span className="business-accent" />
          <h2>South Shore Business</h2>
        </header>

        {/* GRID */}
        <div className="business-grid">
          {articles.map((item, index) => (
            <article className="business-card" key={index}>
              <img src={item.img} alt={item.title} />
              <span className="business-tag">Business</span>
              <h3>{item.title}</h3>
            </article>
          ))}
        </div>

        {/* CTA */}
        <div className="business-cta">
          <button>Read More</button>
        </div>
      </div>
    </section>
  );
}

export default SouthShoreBusiness;
