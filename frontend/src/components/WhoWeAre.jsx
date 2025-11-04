import React, { useContext } from 'react'
import { useNavigate } from "react-router-dom";
import { ContentContext } from "../context/ContentContext";

function WhoWeAre() {
  const { content } = useContext(ContentContext);
  const navigate = useNavigate();
  return (
    <div>
         <section className="gwa-wrap">
        <div className="gwa-container">
          {/* Left: Image */}
          <div className="gwa-left">
           
              <img
                src="assets/whoweare.png"
                alt="Who We Are"
                className="gwa-img"
              />
       
          </div>

          {/* Right: Text */}
          <div className="gwa-right">
            <h2 className="gwa-title">{content?.whoWeAre?.title || 'Who We Are'}</h2>
              <hr></hr>
            <p className="gwa-desc">
              At Growth Avenues, we build behaviour-first mutual fund plans through constant
              discovery, validate them with rigorous data analysis, and execute
              with unwavering discipline. This rare blend of curiosity,
              scientific precision, and behavioral control defines who we are—and
              powers strategies that deliver not just on paper, but under
              pressure of real market.
            </p>

            <button
              type="button"
              className="gwa-cta"
              onClick={() => {
                try {
                  navigate("/about");
                } catch {
                  window.location.href = "/about";
                }
              }}
            >
              About Us
            </button>
          </div>
        </div>
      </section>

      {/* Line + Center pill banner */}
      {/* <section className="gwa-line-wrap">
        <div className="gwa-line" />
        <div className="gwa-center-pill">
          <span className="gwa-center-text">
            Lets Make Some Great Work Together.
          </span>
        </div>
      </section> */}
    </div>
  )
}

export default WhoWeAre
