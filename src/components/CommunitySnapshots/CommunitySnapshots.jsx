import "./CommunitySnapshots.css";
import cs1 from "../../images/CommunitySnapshotsImages/cs1.jpg";
import cs2 from "../../images/CommunitySnapshotsImages/cs2.jpg";
import cs3 from "../../images/CommunitySnapshotsImages/cs3.jpg";
import cs4 from "../../images/CommunitySnapshotsImages/cs4.jpg";

function CommunitySnapshots() {
  return (
    <section className="community-section" aria-labelledby="community-heading">
        <div className="community-container">
    
        <header className="community-header">
          <span className="community-accent"></span>
          <h2 id="community-heading">Community Snapshots</h2>
        </header>
     
        <div className="community-grid">
    
          <article className="community-card">
            <img src={cs1} alt="" />
            <div className="overlay">
              <h4>Hanover Cub Scouts Take Part in Raingutter Regatta</h4>
              <span>23 Nov 2025</span>
            </div>
          </article>
    
          <article className="community-card">
            <img src={cs2} alt="" />
            <div className="overlay">
              <h4>Get Loud at the Library Celebrates 50 Years of NPL</h4>
              <span>26 Oct 2025</span>
            </div>
          </article>
    
          <article className="community-card">
            <img src={cs3} alt="" />
            <div className="overlay">
              <h4>Norwell and Duxbury Girls Youth Soccer Face Off</h4>
              <span>06 Oct 2025</span>
            </div>
          </article>
    
          <article className="community-card">
            <img src={cs4} alt="" />
            <div className="overlay">
              <h4>South Shore Chamber 8:44 Breakfast with Sarah Iselin</h4>
              <span>04 Oct 2025</span>
            </div>
          </article>
    
        </div>
    
        <div className="community-cta">
          <button>See More Community Photos</button>
        </div>
    
        </div>
        </section>
  )
}

export default CommunitySnapshots;
