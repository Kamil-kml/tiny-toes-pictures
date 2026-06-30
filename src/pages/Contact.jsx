import "./Contact.css";

export default function Contact() {
  return (
    <section className="contact">
      <h2>Book Your Session</h2>

      <p>
        I'd love to hear from you! Fill in the form below and I'll get back to
        you as soon as possible to discuss your photography session.
      </p>

      <form action="https://formspree.io/f/xaqgdakn" method="POST">
        {/* Email subject */}
        <input
          type="hidden"
          name="_subject"
          value="New Booking Request - Tiny Toes Pictures"
        />

        {/* Name */}
        <input type="text" name="name" placeholder="Your Name" required />

        {/* Email */}
        <input
          type="email"
          name="email"
          placeholder="Your Email Address"
          required
        />

        {/* Phone */}
        <input type="tel" name="phone" placeholder="Phone Number" />

        {/* Session Type */}
        <select name="session_type" required defaultValue="">
          <option value="" disabled>
            Select Session Type
          </option>

          <option value="newborn">Newborn Photography</option>

          <option value="maternity">Maternity Photography</option>

          <option value="family">Family Photography</option>

          <option value="cake-smash">Cake Smash Session</option>
        </select>

        {/* Baby Name */}
        <input
          type="text"
          name="baby_name"
          placeholder="Baby's Name (optional)"
        />

        {/* Due Date */}
        <label htmlFor="due-date">Baby's Due Date (or Birth Date)</label>

        <input id="due-date" type="date" name="baby_due_date" />

        {/* Preferred Session Date */}
        <label htmlFor="session-date">Preferred Session Date</label>

        <input id="session-date" type="date" name="preferred_session_date" />

        {/* Message */}
        <textarea
          name="message"
          rows="6"
          placeholder="Tell me about your little one, preferred session dates, or ask any questions..."
          required
        ></textarea>

        {/* Privacy Consent */}
        <label className="checkbox">
          <input type="checkbox" name="consent" required /> I agree to the
          Privacy Policy and consent to my information being used to respond to
          my enquiry.
        </label>

        <button type="submit">Book My Session</button>
      </form>
    </section>
  );
}
