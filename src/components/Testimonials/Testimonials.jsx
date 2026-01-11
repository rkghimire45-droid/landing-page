import "./Testimonials.css";

const Testimonials = () => {
  return (
    <section className="stories">
      <div className="stories-left">
        <h2>
          Our Client’s <span>Stories</span>
        </h2>
        <p>
          Empowering people in new a digital journey with our super services
        </p>
      </div>

      <div className="stories-right">
        <div className="story-card">
          <div className="avatar"></div>
          <div className="quote-icon">❮❯</div>

          <p className="story-text">
            “Their reliable IT support means technical issues are resolved
            quickly, keeping our operations smooth and boosting productivity.”
          </p>

          <h4>Aangat</h4>
          <span>Director, NEPSE Trading</span>
        </div>

        <div className="story-card">
          <div className="avatar"></div>
          <div className="quote-icon">❮❯</div>

          <p className="story-text">
            “Our new website has truly transformed our online presence. The
            creative design and seamless functionality have significantly
            boosted our conversions. A real game-changer.”
          </p>

          <h4>Katherine</h4>
          <span>Director, Neptune VR</span>
        </div>
      </div>

      <div className="story-dots">
        <span></span>
        <span></span>
        <span className="active"></span>
      </div>
    </section>
  );
};

export default Testimonials;
