import "./ArticleSection.css";
import image1 from "../../images/ArticleImages/image1.jpg"; 
import image2 from "../../images/ArticleImages/image2.jpg"; 
import image3 from "../../images/ArticleImages/image3.jpg"; 

function ArticleSection() {
  return (
    <section className="articles-wrapper">
      <div className="article-grid">

        <div className="left-column">
          <article className="left-image-card">
            <img src={image3} alt="" />
            <h4>Hanover Keeps Commercial Tax Shift Amid Business Concerns</h4>
            <span className="meta">2 min read</span>
            <p>Collaboration leads to decision to hold steady commercial property tax</p>
          </article>

          <article className="left-text-card">
            <h5>Hanover dominates Norwell in Thanksgiving Day football game</h5>
            <span className="meta">2 min read</span>
          </article>

          <article className="left-text-card">
            <h5>State growth rule change may squeeze Scituate budget</h5>
            <span className="meta">2 min read</span>
          </article>

          <article className="left-text-card">
            <h5>Hanover Finalizes Warrant for Dec. 8 Special Town Meeting </h5>
            <span className="meta">2 min read</span>
          </article>
        </div>

        <div className="center-column">
          <article className="featured-article">
            <img src={image1} alt="" />
            <h3>Hanover Approves MBTA Rules, Punts on Recall Petition</h3>
            <span className="meta">2 min read</span>
          </article>

          <article className="center-horizontal">
            <img src={image2} alt="" />
            <div>
              <h4>Redistricting Work Begins for New Scituate Elementary School</h4>
              <span className="meta">2 min read</span>
              <p>
                Consultant outlines months-long mapping process for Scituate’s 2027 school opening
              </p>
            </div>
          </article>
        </div>

        <div className="right-column">
          <article className="right-text-card">
            <h5>Norwell Schools Report Enrollment Dip, Class Size Pressure</h5>
            <span className="meta">2 min read</span>
            <p>District outlines shifting student numbers during Oct. 20 meeting</p>
          </article>

          <article className="right-text-card">
            <h5>Over 200 South Shore Students Named to BC High Honor Roll</h5>
            <span className="meta">1 min read</span>
          </article>

          <article className="right-text-card">
            <h5>Norwell High’s Fourth Wall Players Present “Mamma Mia!”</h5>
            <span className="meta">2 min read</span>
          </article>

          <article className="right-text-card">
            <h5>Town Reports Major Infrastructure Updates in Norwell</h5>
            <span className="meta">3 min read</span>
          </article>

          <article className="right-text-card">
            <h5>Town Meeting Approves Nearly $1M for Preservation, Land Purchase</h5>
            <span className="meta">3 min read</span>
          </article>
        </div>

      </div>
    </section>
)
}

export default ArticleSection;
