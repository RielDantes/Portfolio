function Contact() {
  const contactInfo = [
    {
      icon: "✉️",
      label: "Email",
      value: "joshuazzs123@gmail.com",
      link: "mailto:joshuazzs123@gmail.com",
    },
    {
      icon: "📍",
      label: "Location",
      value: "Philippines",
      link: "#",
    },
    {
      icon: "💼",
      label: "LinkedIn",
      value: "@joshua-dantes",
      link: "#",
    },
  ];

  const socialLinks = [
    { name: "LinkedIn", url: "#", icon: "🔗" },
    { name: "GitHub", url: "#", icon: "🐙" },
    { name: "Twitter", url: "#", icon: "𝕏" },
    { name: "Instagram", url: "#", icon: "📷" },
  ];

  return (
    <section id="contact" className="py-20 px-4 bg-black">
      <div className="max-w-4xl mx-auto">
        {/* Section Title */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-white">
            Get In Touch
          </h2>
          <div className="w-20 h-1 bg-white mx-auto rounded-full"></div>
          <p className="text-gray-400 text-lg mt-6">
            I'm always open to new opportunities and interesting projects. Let's connect!
          </p>
        </div>

        {/* Contact Info Grid */}
        <div className="grid md:grid-cols-3 gap-6 mb-16">
          {contactInfo.map((info, idx) => (
            <a
              key={idx}
              href={info.link}
              className="group bg-gray-900 border border-white/10 hover:border-white/30 rounded-lg p-6 text-center transition"
            >
              <div className="text-4xl mb-4">{info.icon}</div>
              <h3 className="text-white font-semibold mb-2">{info.label}</h3>
              <p className="text-gray-400 group-hover:text-white transition">{info.value}</p>
            </a>
          ))}
        </div>

        {/* CTA Section */}
        <div className="bg-white rounded-xl p-8 md:p-12 text-center mb-16">
          <h3 className="text-2xl md:text-3xl font-bold text-black mb-4">Ready to collaborate?</h3>
          <p className="text-gray-700 mb-6 text-lg">
            Send me an email and let's start building something amazing together.
          </p>
          <a
            href="mailto:joshuazzs123@gmail.com"
            className="inline-block px-8 py-3 bg-black text-white font-bold rounded-lg hover:bg-gray-800 transition transform hover:scale-105"
          >
            Send Email
          </a>
        </div>

        {/* Social Links */}
        <div className="text-center">
          <p className="text-gray-400 mb-6 font-semibold">CONNECT WITH ME</p>
          <div className="flex justify-center gap-4">
            {socialLinks.map((social) => (
              <a
                key={social.name}
                href={social.url}
                className="w-12 h-12 flex items-center justify-center rounded-full bg-gray-900 border border-white/10 text-xl hover:border-white/30 hover:bg-white/5 transition"
                title={social.name}
              >
                {social.icon}
              </a>
            ))}
          </div>
        </div>

        {/* Footer */}
        <div className="border-t border-white/10 mt-12 pt-8 text-center">
          <p className="text-gray-500 text-sm">
            © 2026 Joshua Gabriel Dantes. All rights reserved.
          </p>
        </div>
      </div>
    </section>
  );
}

export default Contact;