import React from "react";
import { MapPin, ArrowUpRight } from 'lucide-react';
import Footer from "../footer/Footer";
import Navbar from "../navbar/Navbar";
import {toast} from "sonner"
import {Button} from "@/components/ui/button"
// import { Toaster } from "@/components/ui/sonner"
import {handleSuccess} from '../utils/ReactToast'
function Home() {
  const internships = [
    {
      title: "Data Analysis Intern",
      sector: "Banking 🏦",
      company: "State Bank of India",
      skills: ["Excel", "SQL", "Python"],
      location: "Kanpur",
      stipend: "₹8,000/month",
    },
    {
      title: "Web Development Intern",
      sector: "IT 💻",
      company: "NIELIT Delhi",
      skills: ["HTML", "CSS", "JavaScript", "React"],
      location: "New Delhi",
      stipend: "₹10,000/month",
    },
    {
      title: "Health Outreach Assistant",
      sector: "Healthcare 🏥",
      company: "District Hospital Patna",
      skills: ["Communication", "Data Entry", "Public Health Awareness"],
      location: "Patna",
      stipend: "₹5,000/month",
    },
    {
      title: "Agriculture Support Intern",
      sector: "Agriculture 🌾",
      company: "Krishi Vigyan Kendra, Bhopal",
      skills: ["Data Collection", "Field Survey", "MS Excel"],
      location: "Bhopal",
      stipend: "₹6,000/month",
    },
    ,
    {
      title: "Health Outreach Assistant",
      sector: "Healthcare 🏥",
      company: "District Hospital Patna",
      skills: ["Communication", "Data Entry", "Public Health Awareness"],
      location: "Patna",
      stipend: "₹5,000/month",
    },
    {
      title: "Agriculture Support Intern",
      sector: "Agriculture 🌾",
      company: "Krishi Vigyan Kendra, Bhopal",
      skills: ["Data Collection", "Field Survey", "MS Excel"],
      location: "Bhopal",
      stipend: "₹6,000/month",
    },
  ];

  return (
    <>
      <Navbar />

      {/* Section Title */}
      <section className="container min-h-48 sm:min-h-72 flex justify-center items-end">
        <div className="flex items-center justify-center px-4">
          <div className="w-16 sm:w-24 h-[4px] bg-orange-500 rounded"></div>

          <h2 className="mx-3 sm:mx-4 text-sm sm:text-2xl font-bold text-slate-600 text-center">
            Internship suggestion based on your profile
          </h2>

          <div className="w-16 sm:w-24 h-[4px] bg-orange-500 rounded"></div>
        </div>
      </section>

      {/* Internship Cards Grid */}
      <section className="container -mt-16 px-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {
            internships.map((data, index) => (
              <div key={index} className="w-full p-5 bg-white shadow-md rounded-lg border border-gray-200 hover:shadow-lg transition-all duration-300">
                {/* Title */}
                <h2 className="text-lg font-semibold text-gray-900 mb-1">
                  {data.title}
                </h2>

                {/* Sector */}
                <span className="inline-block px-3 py-1 text-sm font-medium bg-blue-100 text-blue-800 rounded">
                  {data.sector}
                </span>

                {/* Company */}
                <p className="text-gray-700 mt-2 mb-3">{data.company}</p>

                {/* Skills */}
                <div className="flex flex-wrap gap-2 mb-3">
                  {data.skills.map((skill) => (
                    <span
                      key={skill}
                      className="px-2 py-1 text-xs font-medium bg-gray-100 text-gray-800 rounded"
                    >
                      {skill}
                    </span>
                  ))}
                </div>

                {/* Location */}
                <p className="text-gray-600 mb-2 flex items-center gap-1">
                  📍 {data.location}
                </p>

                {/* Stipend */}
                <p className="text-gray-700 mb-4">
                  💰 <span className="font-medium">Stipend:</span> {data.stipend}
                </p>

                {/* Apply Button */}
                <Button className="w-full py-2 bg-orange-500 hover:bg-orange-600 text-white font-semibold rounded transition-colors duration-300" 
                variant="outline"
                onClick={() =>
                  handleSuccess("You have applied successfully!")
                }
                >
                  Apply Now
                </Button>
              </div>
            ))
          }
        </div>
        {/* <Toaster/> */}
      </section>

      <Footer />
      
    </>
  );
}

export default Home;
