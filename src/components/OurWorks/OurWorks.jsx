import "./OurWorks.css";


const OurWorks = () => {
  return (
    <section className="recent-works">
      <h2 className="recent-title">Our Recent Works</h2>
      <p className="recent-subtitle">
        We put your ideas and thus your wishes in the form of a unique web
        project that inspires you and your customers.
      </p>

      <div className="works-slider">
        <div className="work-card">
          <img src="/Handy.png" alt="Project 1" />
        </div>

        <div className="work-card">
          <img src="/VR.png" alt="Project 2" />
        </div>

        <div className="work-card">
          <img src="/NepseTrading.png" alt="Project 3" />
        </div>
        <div className="work-card">
          <img src="/Sublime.png" alt="Project 4" />
        </div>
      </div>

      <div className="slider-dots">
        <span className="dot active"></span>
        <span className="dot"></span>
        <span className="dot"></span>
        <span className="dot"></span>
      </div>
    </section>
  );
};

export default OurWorks;
