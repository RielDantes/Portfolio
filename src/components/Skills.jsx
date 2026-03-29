function Skills() {
  const skillCategories = [
    {
      category: "Frontend",
      skills: ["React", "JavaScript", "TypeScript", "Tailwind CSS", "HTML/CSS", "Responsive Design"],
    },
    {
      category: "Backend",
      skills: ["Node.js", "Express.js", "Python", "Laravel", "REST APIs", "WebSockets"],
    },
    {
      category: "Databases",
      skills: ["MySQL", "MongoDB", "PostgreSQL", "Firebase", "Redis"],
    },
    {
      category: "DevOps & Tools",
      skills: ["Git", "GitHub", "Docker", "VS Code", "Vite", "NPM", "Webpack"],
    },
  ];

  return (
    <section id="skills" className="py-20 px-4 bg-black">
      <div className="max-w-6xl mx-auto">
        {/* Section Title */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-white">
            Skills & Technologies
          </h2>
          <div className="w-20 h-1 bg-white mx-auto rounded-full"></div>
        </div>

        {/* Skills Grid */}
        <div className="grid md:grid-cols-2 gap-8 mb-16">
          {skillCategories.map((category, idx) => (
            <div key={idx} className="bg-gray-900 rounded-lg p-6 border border-white/10 hover:border-white/30 transition">
              <h3 className="text-xl font-bold text-white mb-4">{category.category}</h3>
              <div className="flex flex-wrap gap-2">
                {category.skills.map((skill) => (
                  <span
                    key={skill}
                    className="px-3 py-1 bg-gray-800 text-white text-sm rounded-full hover:bg-white/10 hover:text-white transition"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Skills;