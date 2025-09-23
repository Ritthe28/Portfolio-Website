import React from "react";
import weather from "../../assets/weather.png";
import RealEstateProject from "../../assets/RealEstateProject.png";
import Todo from "../../assets/Todo.png";

const projectData = [
  {
    title: "Weather Website",
    description:
      "Stay informed with the latest weather updates using our sleek and intuitive Weather Wiz. Built with HTML, CSS, and JavaScript, our website provides real-time data on temperature, humidity, and wind speed.",
    image: weather,
    github: "https://github.com/Ritthe28/Weather-App",
  },
  {
    title: "Real Estate Website",
    description:
      "Discover your dream home with EstateEase, a modern real estate platform crafted with TailwindCSS and React. Seamlessly browse listings, view photos, and access property details all in one place.",
    image: RealEstateProject,
    github: "https://github.com/Ritthe28/Real-Estate-Website",
  },
  {
    title: "Task Master",
    description:
      "Boost your productivity with TaskMaster, a to-do list application built with TailwindCSS and React. Manage tasks, set priorities, and track progress with a clean, intuitive interface.",
    image: Todo,
    github: "https://github.com/Ritthe28/React-Todo-Project",
  },
];

const Projects = () => {
  return (
    <section
      className="min-w-[100vw] mt-[50px] bg-black text-white"
      id="Projects"
    >
      {/* Header */}
      <div className="w-full min-h-[12vh] text-2xl font-bold bg-slate-600 flex justify-center items-center">
        Projects
      </div>

      {/* Project Cards */}
      <div className="container mx-auto flex flex-col gap-12 py-10">
        {projectData.map((project, index) => (
          <div
            key={index}
            className={`flex flex-col sm:flex-row items-center gap-8 ${
              index % 2 === 1 ? "sm:flex-row-reverse" : ""
            }`}
          >
            {/* Image */}
            <div className="sm:w-[40%] flex justify-center items-center">
              <img
                src={project.image}
                alt={`${project.title} Screenshot`}
                className="w-[70%] rounded-md shadow-lg"
              />
            </div>

            {/* Description */}
            <div className="sm:w-[50%] text-justify px-6">
              <h2 className="text-xl font-black mb-3">{project.title}</h2>
              <p className="mb-4 leading-relaxed">{project.description}</p>
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="text-green-500 font-medium hover:underline"
              >
                🔗 View Code on GitHub
              </a>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Projects;
