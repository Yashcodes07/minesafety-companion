import React from "react";

const hazards = [
  {
    title: "Roof Collapse",
    image: "/roof.webp",
    description: "Failure of mine roof leading to rock falls, posing severe danger to workers."
  },
  {
    title: "Gas Explosion",
    image: "/gas.avif",
    description: "Methane gas accumulation can ignite, causing massive underground explosions."
  },
  {
    title: "Dust Inhalation",
    image: "/dust.jpg",
    description: "Prolonged exposure to coal and silica dust leads to respiratory diseases like pneumoconiosis."
  },
  {
    title: "Equipment Failure",
    image: "/equi failure.jpg",
    description: "Mechanical failure of drilling or loading machines can cause fatal accidents."
  },
  {
    title: "Flooding",
    image: "/flooding.jpg",
    description: "Water inrush from underground aquifers or surface water can trap miners."
  },
  {
    title: "Electrical Hazards",
    image: "/electrical.webp",
    description: "Faulty wiring or equipment causes electrocution risks in damp mining environments."
  },
  {
    title: "Fire Outbreak",
    image: "/fire.jpg",
    description: "Coal seams or equipment overheating can ignite fires underground."
  },
  {
    title: "Toxic Gas Exposure",
    image: "/gas2.jpg",
    description: "Exposure to gases like carbon monoxide can cause suffocation and poisoning."
  },
  {
    title: "Noise Pollution",
    image: "noise.jpg",
    description: "Continuous drilling and blasting causes hearing loss and long-term health effects."
  },

];

const Hazards = () => {
  return (
    <div className="p-6 flex flex-col gap-6">
      <h1 className="text-2xl font-bold">Mining Hazards</h1>
      <p className="text-gray-700">Common hazards in mining that officers should monitor regularly.</p>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {hazards.map((hazard, index) => (
          <div key={index} className="bg-white rounded-xl shadow-lg overflow-hidden">
            <img 
              src={hazard.image} 
              alt={hazard.title} 
              className="h-40 w-full object-cover"
            />
            <div className="p-4">
              <h2 className="text-lg font-semibold">{hazard.title}</h2>
              <p className="text-gray-600 text-sm mt-2">{hazard.description}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Hazards;
