import React from 'react';
// import self from '../../assets/self.jpg';
import self from "../../assets/self.png"

const FirstSection = () => {
  return (
    <section
      className="first-section min-h-fit sm:pb-12 flex min-w-[100vw] bg-gray-800 text-white flex-col sm:flex-row justify-around"
      id="Home"
    >
      {/* Image Section */}
      <div className="right flex justify-center items-center h-full mt-[14vh] p-6">
      <img
  className="sm:h-[300px] sm:w-[300px] h-[200px] w-[200px] md:h-[350px] md:w-[350px] rounded-[30px] shadow-lg object-contain bg-white p-2"
  src={self}
  alt="Portrait of Rohit"
/>

      </div>

      {/* Text Section */}
      <div className="left h-full sm:mt-[14vh] mt-4 text-justify p-6 max-w-2xl">
        <h2 className="text-2xl font-semibold mb-4">👋 Hi, I'm Rohit!</h2>
        <p className="leading-relaxed text-lg">
          A passionate web developer with expertise in a range of programming
          languages and technologies, including{" "}
          <span className="text-green-600 font-medium">
            C++, Java, HTML, CSS, TailwindCSS, JavaScript, Node.js, and React
          </span>
          . My journey in web development is fueled by my curiosity and
          enthusiasm to build intuitive and dynamic web experiences.
        </p>
        <p className="leading-relaxed text-lg mt-3">
          I thrive on turning complex problems into simple, beautiful, and
          user-friendly solutions. Whether it's crafting a responsive layout or
          developing a full-fledged web application, I am committed to
          delivering high-quality work and continuously expanding my skill set.
        </p>

        {/* Social Links */}
        <div className="mt-6 space-y-3">
          <div className="flex items-center">
            <h3 className="text-lg font-bold">LinkedIn&nbsp;:</h3>
            <a
              className="text-green-500 hover:underline ml-2"
              href="https://www.linkedin.com/in/rohit-ritthe-332043245/"
              target="_blank"
              rel="noopener noreferrer"
            >
              www.linkedin.com/in/rohit-ritthe-332043245/
            </a>
          </div>

          <div className="flex items-center">
            <h3 className="text-lg font-bold">GitHub&nbsp;&nbsp;:</h3>
            <a
              className="text-green-500 hover:underline ml-2"
              href="https://github.com/Ritthe28"
              target="_blank"
              rel="noopener noreferrer"
            >
              github.com/Ritthe28
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FirstSection;
