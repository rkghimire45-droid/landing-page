import "./Services.css";


const Services = () => {
  return (
    <section className="services">
      <h2 className="services-title">Our Services</h2>
      <p className="services-subtitle">
        We put your ideas and wishes into unique web projects that inspire you
        and your customers.
      </p>

      <div className="services-cards">
        <div className="service-card">
          <img src="/CloudService.png" alt="Cloud Services" />
          <div className="service-content">
            <h3>Cloud Services</h3>
            <p>
              Scalable, secure cloud solutions that empower your business.
            </p>
          </div>
        </div>

        <div className="service-card featured">
          <img src="/ITSupport.png" alt="IT Support" />
          <div className="service-content">
            <h3>IT/Tech Support</h3>
            <p>
              Reliable, round-the-clock IT support that keeps your business
              running smoothly.
            </p>
          </div>
        </div>

        <div className="service-card">
          <img src="/DigitalMarketing.png" alt="Digital Marketing" />
          <div className="service-content">
            <h3>Digital Marketing</h3>
            <p>
              Grow your brand with targeted social media and digital marketing
              strategies.
            </p>
          </div>
        </div>
      </div>

      <button className="services-btn">
        Explore More Services <span>›</span>
      </button>
    </section>
  );
};

export default Services;
