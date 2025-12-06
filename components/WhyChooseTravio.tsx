"use client";
import { Shield, Users, Sparkles } from "lucide-react";

export default function WhyChooseTravio() {
  return (
    <div className="w-full bg-gradient-to-br from-gray-50 to-gray-100 py-16 px-4">
      <div className="max-w-6xl mx-auto">

        {/* Heading */}
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-3 inline-block">
            Why Choose Travio
          </h1>

          {/* LONGER Underline */}
          <div className="h-1 bg-gradient-to-r from-cyan-500 to-blue-500 mx-auto mb-6 w-full max-w-[500px]" />

          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Experience travel like never before with features designed for modern explorers
          </p>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">

          {/* Card 1 */}
          <div className="relative bg-white rounded-3xl p-8 h-[380px] shadow-lg hover:shadow-xl transition-shadow duration-300 overflow-hidden">
            
            {/* SEMI-CIRCLE inside card */}
            <div className="absolute top-0 right-0 w-40 h-40 bg-blue-100 rounded-full translate-x-10 -translate-y-10 opacity-60"></div>

            <div className="flex flex-col text-left relative z-10">
              {/* Icon left side */}
              <div className="w-16 h-16 bg-gradient-to-br from-blue-400 to-blue-600 rounded-2xl flex items-center justify-center mb-6 shadow-md">
                <Users className="w-8 h-8 text-white" strokeWidth={2} />
              </div>

              <h2 className="text-xl font-bold text-gray-900 mb-3">
                Connect Authentically
              </h2>

              <p className="text-gray-600 leading-relaxed">
                Meet verified travelers who share your interests, travel style, and destinations.
                Build meaningful connections before you go.
              </p>
            </div>
          </div>

          {/* Card 2 */}
          <div className="relative bg-white rounded-3xl p-8 h-[380px] shadow-lg hover:shadow-xl transition-shadow duration-300 overflow-hidden">

            <div className="absolute top-0 right-0 w-40 h-40 bg-pink-100 rounded-full translate-x-10 -translate-y-10 opacity-60"></div>

            <div className="flex flex-col text-left relative z-10">
              <div className="w-16 h-16 bg-gradient-to-br from-purple-400 to-pink-500 rounded-2xl flex items-center justify-center mb-6 shadow-md">
                <Sparkles className="w-8 h-8 text-white" strokeWidth={2} />
              </div>

              <h2 className="text-xl font-bold text-gray-900 mb-3">
                AI-Powered Matching
              </h2>

              <p className="text-gray-600 leading-relaxed">
                Our smart algorithm matches you with compatible travel companions based on your
                preferences, personality, and travel goals.
              </p>
            </div>
          </div>

          {/* Card 3 */}
          <div className="relative bg-white rounded-3xl p-8 h-[380px] shadow-lg hover:shadow-xl transition-shadow duration-300 overflow-hidden">

            <div className="absolute top-0 right-0 w-40 h-40 bg-emerald-100 rounded-full translate-x-10 -translate-y-10 opacity-60"></div>

            <div className="flex flex-col text-left relative z-10">
              <div className="w-16 h-16 bg-gradient-to-br from-emerald-400 to-teal-500 rounded-2xl flex items-center justify-center mb-6 shadow-md">
                <Shield className="w-8 h-8 text-white" strokeWidth={2} />
              </div>

              <h2 className="text-xl font-bold text-gray-900 mb-3">
                Travel Safely
              </h2>

              <p className="text-gray-600 leading-relaxed">
                Verified profiles, secure messaging, and safety features ensure you can focus on
                the adventure, not the worries.
              </p>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
