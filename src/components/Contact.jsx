export default function Contact() {
  const phoneNumber = "919807530639";

  const handleWhatsApp = () => {
    const name = document.getElementById("contact-name").value;
    const message = document.getElementById("contact-message").value;

    const waLink = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(
      `Hello, my name is ${name}. ${message}`
    )}`;

    window.open(waLink, "_blank");
  };

  const handleCall = () => {
    window.location.href = `tel:+${phoneNumber}`;
  };

  return (
    <section id="contact" className="py-20 px-6">
      <h2 className="text-4xl md:text-5xl font-bold text-center text-white mb-12">
        Contact Us
      </h2>

      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-10">
        {/* Contact Form */}
        <div className="bg-white/10 backdrop-blur-xl border border-white/20 p-8 rounded-3xl shadow-2xl hover:shadow-3xl transition duration-500">
          <input
            id="contact-name"
            type="text"
            placeholder="Your Name"
            className="w-full p-4 mb-4 rounded-xl bg-white/10 border border-white/20 text-white placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-pink-400"
            required
          />

          <textarea
            id="contact-message"
            placeholder="Your Message"
            rows="5"
            className="w-full p-4 mb-6 rounded-xl bg-white/10 border border-white/20 text-white placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-pink-400"
            required
          ></textarea>

          <div className="flex flex-col sm:flex-row gap-4">
            <button
              type="button"
              onClick={handleWhatsApp}
              className="flex-1 bg-green-500 text-white py-4 rounded-xl font-semibold hover:scale-105 hover:bg-green-600 transition duration-300"
            >
              Send on WhatsApp
            </button>

            <button
              type="button"
              onClick={handleCall}
              className="flex-1 bg-pink-500 text-white py-4 rounded-xl font-semibold hover:scale-105 hover:bg-pink-600 transition duration-300"
            >
              Call Now
            </button>
          </div>
        </div>

        {/* Contact Info */}
        <div className="bg-white/10 backdrop-blur-xl border border-white/20 p-8 rounded-3xl shadow-2xl hover:shadow-3xl transition duration-500">
          <h3 className="text-2xl font-semibold text-white mb-4">
            Visit Our Academy
          </h3>

          <p className="text-gray-200 mb-2">
            Ratanpur Colony, Kanpur, Uttar Pradesh - 208020
          </p>

          <p className="text-gray-200 mb-6">
            Phone: +91 9807530639
          </p>

          <iframe
            title="map"
            className="w-full h-72 rounded-2xl border border-white/20"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3430.480279702526!2d76.70774331512963!3d30.704649981642424!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390fee6b4e8f7f73%3A0xd6b62a6724e7dcf5!2sMohali%2C%20Punjab!5e0!3m2!1sen!2sin!4v1694587632101!5m2!1sen!2sin"
            loading="lazy"
            allowFullScreen
          ></iframe>
        </div>
      </div>
    </section>
  );
}