import React from "react";
import Nodejs from "../../assets/Nodejs.jpg";
import cloud from "../../assets/cloud.jpg";

const Certificate = () => {
  const certificates = [
    { id: 1, img: Nodejs, title: "Node.js Certificate" },
    { id: 2, img: cloud, title: "Cloud Certificate" },
  ];

  return (
    <div className="text-white">
      <h1 className="m-auto w-fit text-4xl mb-6">Certificates</h1>
      <div className="flex flex-col items-center gap-6">
        {certificates.map((cert) => (
          <div key={cert.id} className="p-2 w-full flex justify-center">
            <img
              className="w-[80%] rounded-lg shadow-lg hover:scale-105 transition-transform duration-300"
              src={cert.img}
              alt={cert.title}
            />
          </div>
        ))}
      </div>
    </div>
  );
};

export default Certificate;
