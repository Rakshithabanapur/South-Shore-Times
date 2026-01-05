import "./SouthShoreLife.css";

import ssl1 from "../../images/SouthShoreLifeImages/ssl1.avif";
import ssl2 from "../../images/SouthShoreLifeImages/ssl2.avif";
import ssl3 from "../../images/SouthShoreLifeImages/ssl3.avif";
import ssl4 from "../../images/SouthShoreLifeImages/ssl4.avif";
import ssl5 from "../../images/SouthShoreLifeImages/ssl5.avif";
import ssl6 from "../../images/SouthShoreLifeImages/ssl6.avif";

function SouthShoreLife() {
  return (
    <section className="ssl-section">
      <div className="ssl-container">
        <header className="ssl-header">
          <span className="ssl-accent"></span>
          <h2>South Shore Life</h2>
        </header>

        <div className="ssl-grid">

          <article className="ssl-featured">
            <img src={ssl1} alt="" />
            <span className="ssl-tag">Health & Wellness</span>
            <h3>Feel-Good Gifts that Support Winter Wellness</h3>
            <p>
              Elliott Physical Therapy PTs share favorite stocking stuffers as
              residents look for meaningful health-focused holiday gifts.
            </p>
          </article>

          <div className="ssl-column">
            <article className="ssl-item">
              <img src={ssl2} alt="" />
              <div>
                <span className="ssl-tag">Lifestyle</span>
                <h4>What Parents Should Ask When Choosing a Private School</h4>
              </div>
            </article>

            <article className="ssl-item">
              <img src={ssl3} alt="" />
              <div>
                <span className="ssl-tag">Lifestyle</span>
                <h4>The Company Theatre Earns Major 2025 BroadwayWorld Nominations</h4>
              </div>
            </article>

            <article className="ssl-item">
              <img src={ssl4} alt="" />
              <div>
                <span className="ssl-tag">Health and Wellness</span>
                <h4>Finding calm and strength in a busy holiday season</h4>
              </div>
            </article>
          </div>

          <div className="ssl-column">
            <article className="ssl-item">
              <img src={ssl5} alt="" />
              <div>
                <span className="ssl-tag">Lifestyle</span>
                <h4>Rethinking Holiday Lists with Experience Gifts</h4>
              </div>
            </article>

            <article className="ssl-item">
              <img src={ssl6} alt="" />
              <div>
                <span className="ssl-tag">Health & Wellness</span>
                <h4>Finding Calm and Strength in a Busy Holiday Season</h4>
              </div>
            </article>
          </div>

        </div>
      </div>
    </section>
  );
}

export default SouthShoreLife;