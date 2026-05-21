import "./Contact.css";

function Contact() {
  return (
    <div>
      <section className="contact_info">
        <h1>Contact Us</h1>
        <h3>Any questions or remarks? Just write us a message</h3>
        <input type="email" placeholder="Enter Email" />
        <input type="text" placeholder="Enter Name" />
        <button>submit</button>
      </section>
      <section className="bg_1">
        <div id="bg_2">
          <div id="icon">
            <i className="bi bi-geo-alt-fill" id="icon_1"></i>
            <i class="bi bi-telephone-fill" id="icon_2"></i>
            <i class="bi bi-person-walking" id="icon_3"></i>
          </div>
        </div>
      </section>
    </div>
  );
}
export default Contact;
