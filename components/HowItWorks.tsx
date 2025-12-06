"use client";

import Image from "next/image";
import { useState } from "react";

export default function HowItWorks() {
  const [step, setStep] = useState(1);

  const steps = [
    {
      id: 1,
      title: "Plan smarter with AI",
      desc: "Experience AI-powered travel planning designed for modern explorers.",
      img: "/images/step1.png",
    },
    {
      id: 2,
      title: "Meet verified, like-minded travelers",
      desc: "Discover travelers who match your vibe and destination.",
      img: "/images/step2.png",
    },
    {
      id: 3,
      title: "Stay safe with built-in protection",
      desc: "Your safety is our priority with identity checks & secure systems.",
      img: "/images/step3.png",
    },
    {
      id: 4,
      title: "Earn rewards & authentic experiences",
      desc: "Earn points, rewards and enjoy real local experiences.",
      img: "/images/step4.png",
    },
  ];

  const currentImage =
    steps.find((s) => s.id === step)?.img ?? "/images/step1.png";

  return (
    <section className="w-full min-h-screen bg-[#eef3ff] px-8 py-24 flex flex-col items-center">
      
      {/* Heading */}
      <h1 className="text-4xl font-bold text-gray-900 text-center">How it works</h1>
      <div className="w-74 h-1 bg-blue-600 mt-3 mb-8"></div>

      <p className="text-gray-600 mb-12 text-center max-w-2xl">
        Experience travel like never before with features designed for modern explorers.
      </p>

      <div className="flex flex-col lg:flex-row items-start gap-16 max-w-6xl w-full">

        {/* IMAGE WITH CUSTOM SHAPE */}
        <div className="w-full lg:w-1/2 flex justify-center sticky top-20">
          <div className="w-[380px] h-[450px] overflow-hidden shadow-xl
            rounded-tl-[90px] rounded-tr-[0px] rounded-br-[90px] rounded-bl-[0px]">
            <Image
              src={currentImage}
              alt="How it works step"
              width={500}
              height={600}
              className="w-full h-full object-cover transition-all duration-500"
            />
          </div>
        </div>

        {/* RIGHT SIDE (NO SCROLLBAR) */}
        <div className="w-full lg:w-1/2 flex gap-6">

          {/* Single scrollbar-like bar */}
          <div className="relative">
            {/* Full vertical line */}
            <div className="w-1 bg-gray-300 h-[450px] rounded-lg" />

            {/* Movable blue indicator */}
            <div
              className="absolute left-0 w-1 bg-blue-600 rounded-lg transition-all duration-300"
              style={{
                height: "90px",
                top: `${(step - 1) * 110}px`,
              }}
            ></div>
          </div>

          {/* NORMAL NON-SCROLL STEPS */}
          <div className="w-full">

            {steps.map((s) => (
              <div
                key={s.id}
                onMouseEnter={() => setStep(s.id)}
                onClick={() => setStep(s.id)}
                className={`flex flex-col gap-1 p-4 mb-6 rounded-xl cursor-pointer transition
                ${
                  step === s.id
                    ? "bg-white shadow-md border-l-4 border-blue-600"
                    : "hover:bg-white/60"
                }`}
              >
                
                <div className="flex items-center gap-4">
                  <div
                    className={`min-w-[40px] min-h-[40px] flex items-center justify-center rounded-full border 
                      ${
                        step === s.id
                          ? "bg-blue-600 text-white border-blue-600"
                          : "bg-gray-100 text-gray-700"
                      }`}
                  >
                    {s.id}
                  </div>

                  <h3 className="text-xl font-semibold text-gray-900">
                    Step {s.id}
                  </h3>
                </div>

                <p className="text-gray-600 ml-[54px]">{s.desc}</p>
              </div>
            ))}

          </div>
        </div>
      </div>

    </section>
  );
}
