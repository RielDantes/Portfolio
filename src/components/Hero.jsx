import portrait from "../assets/portrait.jpg";

function Hero() {
  return (
    <section
      id="hero"
      className="min-h-screen pt-20 flex flex-col justify-center items-center px-4 bg-black"
    >
      <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-12 items-center">
        {/* Left side - Text Content */}
        <div>
          {/* Badge */}
          <div className="mb-6 inline-block">
            <span className="px-4 py-2 rounded-full bg-gray-900 border border-white/30 text-white text-sm font-medium">
              Welcome to my portfolio
            </span>
          </div>

          {/* Main heading */}
          <h1 className="text-5xl md:text-6xl font-bold mb-6 text-white">
            Joshua Gabriel Dantes
          </h1>

          {/* Subheading */}
          <p className="text-xl md:text-2xl text-gray-300 mb-8">
            Full-Stack Web Developer & Computer Science Graduate
          </p>

          {/* Description */}
          <p className="text-gray-400 text-lg mb-8 leading-relaxed">
            Specializing in building modern web applications with React, Node.js, and Python. 
            Passionate about creating elegant solutions to complex problems.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4">
            <a
              href="#projects"
              className="px-8 py-3 bg-black text-white border-2 border-white font-semibold rounded-lg hover:bg-white hover:text-black transition transform hover:scale-105"
            >
              View My Work
            </a>
            <a
              href="#contact"
              className="px-8 py-3 border-2 border-white text-white font-semibold rounded-lg hover:bg-white hover:text-black transition"
            >
              Get In Touch
            </a>
          </div>
        </div>

        {/* Right side - Profile Image */}
        <div className="flex justify-center md:justify-end">
          <div className="relative">
            {/* Glow effect background */}
            <div className="absolute inset-0 bg-white rounded-2xl blur-2xl opacity-10"></div>
            
            {/* Image container */}
            <div className="relative w-full max-w-sm rounded-2xl border-2 border-white/30 overflow-hidden shadow-2xl hover:border-white transition duration-300 bg-gray-900">
              <img
                src={portrait}
                alt="Joshua Gabriel Dantes"
                className="w-full h-auto object-cover"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="mt-16 animate-bounce">
        <svg className="w-6 h-6 mx-auto text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
        </svg>
      </div>
    </section>
  );
}

export default Hero;