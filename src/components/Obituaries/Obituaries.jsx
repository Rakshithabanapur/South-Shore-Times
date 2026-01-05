import "./Obituaries.css";

import o1 from "../../images/ObituariesImages/o1.avif";
import o2 from "../../images/ObituariesImages/o2.avif";
import o3 from "../../images/ObituariesImages/o3.avif";
import o4 from "../../images/ObituariesImages/o4.avif";
import o5 from "../../images/ObituariesImages/o5.avif";
import o6 from "../../images/ObituariesImages/o6.avif";

function Obituaries() {
  return (
    <section className="obituaries-section" aria-labelledby="obituaries-heading">
      <div className="obituaries-container">

        <header className="obituaries-header">
          <span className="obituaries-accent"></span>
          <h2 id="obituaries-heading">Obituaries</h2>
        </header>

        <div className="obituaries-grid">

          <article className="obituary-card">
            <img src={o1} alt="Ryan Taylor Parsons" />
            <p>Ryan Taylor Parsons</p>
          </article>

          <article className="obituary-card">
            <img src={o2} alt="John F. Crowley" />
            <p>John F. Crowley</p>
          </article>

          <article className="obituary-card">
            <img src={o3} alt="Kathleen M. Kiley" />
            <p>Kathleen M. Kiley</p>
          </article>

          <article className="obituary-card">
            <img src={o4} alt="Louis J. Carpenito" />
            <p>Louis J. Carpenito</p>
          </article>

          <article className="obituary-card">
            <img src={o5} alt="Eunice M. Hannon" />
            <p>Eunice M. Hannon</p>
          </article>

          <article className="obituary-card">
            <img src={o6} alt="Michael Joseph Marrone" />
            <p>Michael Joseph Marrone</p>
          </article>

        </div>

        <div className="obituaries-cta">
          <button>Read More</button>
        </div>

      </div>
    </section>
  );
}

export default Obituaries;
