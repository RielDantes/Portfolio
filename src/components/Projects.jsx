function Projects() {
  const projects = [
    {
      id: 1,
      title: "HydroNew",
      description: "A comprehensive water management system built in 8 weeks with a team of 6.",
      technologies: ["React", "Node.js", "MongoDB", "Tailwind CSS"],
      link: "https://hydronew.app/",
      github: "#",
      featured: true,
    },
    {
      id: 2,
      title: "Portfolio Website",
      description: "Modern, responsive portfolio showcasing projects and skills with smooth animations.",
      technologies: ["React", "Tailwind CSS", "Vite"],
      link: "#",
      github: "#",
      featured: false,
    },
    {
      id: 3,
      title: "Task Management App",
      description: "Full-stack application for managing tasks with real-time updates.",
      technologies: ["React", "Express", "PostgreSQL", "Socket.io"],
      link: "#",
      github: "#",
      featured: false,
    },
    {
      id: 4,
      title: "Weather Dashboard",
      description: "Real-time weather application with location-based forecasting.",
      technologies: ["React", "API Integration", "Chart.js"],
      link: "#",
      github: "#",
      featured: false,
    },
  ];

  return (
    <section id="projects" className="py-20 px-4 bg-black">
      <div className="max-w-6xl mx-auto">
        {/* Section Title */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-white">
            Recent Projects
          </h2>
          <div className="w-20 h-1 bg-white mx-auto rounded-full"></div>
        </div>

        {/* Featured Project */}
        {projects.filter((p) => p.featured).map((project) => (
          <div
            key={project.id}
            className="mb-12 group bg-gray-900 rounded-xl overflow-hidden border border-white/20 hover:border-white transition"
          >
            <div className="p-8 md:p-12">
              <h3 className="text-3xl font-bold text-white mb-4">{project.title}</h3>
              <p className="text-gray-300 text-lg mb-6">{project.description}</p>

              <div className="flex flex-wrap gap-2 mb-8">
                {project.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="px-3 py-1 bg-gray-800 border border-white/20 text-white text-sm rounded-full"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <div className="flex gap-4">
                <a
                  href={project.link}
                  className="px-6 py-2 bg-white text-black font-semibold rounded-lg hover:bg-gray-200 transition"
                >
                  View Project
                </a>
                <a
                  href={project.github}
                  className="px-6 py-2 border-2 border-white text-white font-semibold rounded-lg hover:bg-white hover:text-black transition"
                >
                  GitHub
                </a>
              </div>
            </div>
          </div>
        ))}

        {/* Other Projects Grid */}
        <div className="grid md:grid-cols-2 gap-8">
          {projects.filter((p) => !p.featured).map((project) => (
            <div
              key={project.id}
              className="group bg-gray-900 hover:bg-gray-800 rounded-lg p-6 border border-white/10 hover:border-white/30 transition"
            >
              <h3 className="text-xl font-bold text-white mb-3">{project.title}</h3>
              <p className="text-gray-400 text-sm mb-4">{project.description}</p>

              <div className="flex flex-wrap gap-2 mb-6">
                {project.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="px-2 py-1 bg-gray-800 text-white text-xs rounded"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <div className="flex gap-2">
                <a
                  href={project.link}
                  className="text-white hover:text-gray-300 font-semibold transition"
                >
                  View →
                </a>
              </div>
            </div>
          ))}
        </div>

        {/* View All Link */}
        <div className="text-center mt-12">
          <a
            href="#"
            className="inline-block text-white hover:text-gray-300 font-semibold text-lg transition"
          >
            View All Projects →
          </a>
        </div>
      </div>
    </section>
  );
}

export default Projects;