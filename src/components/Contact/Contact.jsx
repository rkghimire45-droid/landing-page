import "./Contact.css";

function Contact() {
  return (
    <section className="contact">
      <div className="contact-container">

        {/* LEFT: FORM */}
        <div className="contact-form">
          <h2>Let’s work together!</h2>
          <p>
            We simplify innovation to deliver IT solutions that elevate your
            business. Just simple like that!
          </p>

          <form>
            <div className="input-row">
              <input type="text" placeholder="First name" />
              <input type="text" placeholder="Last name" />
            </div>

            <div className="input-row">
              <input type="email" placeholder="Email address" />
              <input type="tel" placeholder="Phone number" />
            </div>

            <select>
              <option>Choose Service</option>
              <option>Web Development</option>
              <option>Mobile App Development</option>
              <option>UI/UX Design</option>
              <option>Cloud Solutions</option>
            </select>

            <textarea placeholder="Message"></textarea>

            <button type="submit">Send Message</button>
          </form>
        </div>

        {/* RIGHT: CONTACT INFO */}
        <div className="contact-info">
          <div className="info-block">
            <div className="icon">📞</div>
            <div>
              <h4>Phone</h4>
              <p>+61 485 872 506</p>
              <p>+61 417 016 864</p>
              <p>+61 400 151 400</p>
            </div>
          </div>

          <div className="info-block">
            <div className="icon">✉️</div>
            <div>
              <h4>Email</h4>
              <p>info@emperictech.com</p>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}

export default Contact;
