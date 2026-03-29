function About() {
  const experiences = [
    { year: "2024", title: "Full-Stack Developer", company: "Self-Employed" },
    { year: "2023", title: "Web Developer Intern", company: "Tech Company" },
    { year: "2022", title: "BS Computer Science", company: "University" },
  ];

  const techStack = {
    frontend: ["React", "JavaScript", "Tailwind CSS", "HTML/CSS"],
    backend: ["Node.js", "Python", "Express.js", "REST APIs"],
    tools: ["Git", "VS Code", "Figma", "Docker"],
  };

  return (
    <section id="about" className="py-20 px-4 bg-slate-900">
      <div className="max-w-6xl mx-auto">
        {/* Section Title */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-white">
            About Me
          </h2>
          <div className="w-20 h-1 bg-white mx-auto rounded-full"></div>
        </div>

        <div className="grid md:grid-cols-2 gap-12 mb-16">
          {/* About Text */}
          <div>
            <p className="text-gray-300 text-lg leading-relaxed mb-6">
              I'm a full stack web developer, creating new solutions and projects with javascript, java, php.
            </p>
            <p className="text-gray-400 text-lg leading-relaxed mb-6">
              Lately, I have been diving deep into the world of data analytics and have started my journey to become a data analytics focusing on making what I find in data into solutions.
            </p>
          </div>

          {/* Tech Stack */}
          <div className="space-y-6">
            {Object.entries(techStack).map(([category, techs]) => (
              <div key={category}>
                <h3 className="text-white font-semibold mb-3 capitalize">{category}</h3>
                <div className="flex flex-wrap gap-2">
                  {techs.map((tech) => (
                    <span
                      key={tech}
                      className="px-3 py-1 bg-gray-900 border border-white/30 text-white text-sm rounded-full hover:border-white transition"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Experience Timeline */}
        <div className="mt-16">
          <h3 className="text-2xl font-bold mb-8 text-white">Experience & Education</h3>
          <div className="space-y-8">
            {experiences.map((exp, idx) => (
              <div key={idx} className="flex gap-4">
                <div className="flex flex-col items-center">
                  <div className="w-4 h-4 bg-white rounded-full mt-2"></div>
                  {idx !== experiences.length - 1 && (
                    <div className="w-1 h-20 bg-white"></div>
                  )}
                </div>
                <div className="pb-8">
                  <p className="text-white font-semibold">{exp.year}</p>
                  <h4 className="text-xl font-bold text-white">{exp.title}</h4>
                  <p className="text-gray-400">{exp.company}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;