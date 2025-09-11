import React from "react";

function Home() {
  const internships = [
    {
      title: "Data Analysis Intern",
      sector: "Banking 🏦",
      company: "State Bank of India",
      skills: ["Excel", "SQL", "Python"],
      location: "Kanpur",
      action: "[Apply Now]",
    },
    {
      title: "Web Development Intern",
      sector: "IT 💻",
      company: "NIELIT Delhi",
      skills: ["HTML", "CSS", "JavaScript", "React"],
      location: "New Delhi",
      action: "[Apply Now]",
    },
    {
      title: "Health Outreach Assistant",
      sector: "Healthcare 🏥",
      company: "District Hospital Patna",
      skills: ["Communication", "Data Entry", "Public Health Awareness"],
      location: "Patna",
      action: "[Apply Now]",
    },
    {
      title: "Agriculture Support Intern",
      sector: "Agriculture 🌾",
      company: "Krishi Vigyan Kendra, Bhopal",
      skills: ["Data Collection", "Field Survey", "MS Excel"],
      location: "Bhopal",
      action: "[Apply Now]",
    },
    {
      title: "Digital Media Intern",
      sector: "Media & Communication 🎨",
      company: "Ministry of Culture Jaipur",
      skills: ["Canva", "Video Editing", "Social Media Management"],
      location: "Jaipur",
      action: "[Apply Now]",
    },
  ];

  return (
    <>
      <section className="relative container min-h-screen h-auto w-full flex justify-center">
        <div className="flex items-center justify-center my-8 absolute top-16 sm:top-44 px-4">
          {/* Left line */}
          <div className="w-24 h-[4px] bg-orange-500 rounded"></div>

          {/* Title */}
          <h2 className="mx-4 text-[15px] sm:text-2xl font-bold text-slate-600">
            Internship suggestion based on your profile
          </h2>

          {/* Right line */}
          <div className="w-24 h-[4px] bg-orange-500 rounded"></div>
        </div>
        <div className="container absolute min-h-8  top-40 sm:top-72">
          <div className="overflow-x-auto">
            <table className="table -mb-5 sm:mb-0">
              <thead>
                <tr className="text-secondaryColor">
                  <th>Sr. No</th>
                  <th>Title</th>
                  <th>Sector</th>
                  <th>Company</th>
                  <th>Skills</th>
                  <th>Location</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {internships.map((data, index) => (
                  <tr
                    key={index}
                    className="hover:bg-slate-100"
                  >
                    <th>{index + 1}</th>
                    <td>{data.title}</td>
                    <td>{data.sector}</td>
                    <td>{data.company}</td>
                    <td>{data.skills.join(", ")}</td>
                    <td>{data.location}</td>
                    <td className="text-primarColor font-semibold">
                      <a href="#">{data.action}</a>
                    </td>
                  </tr>
                ))}
              </tbody>
              {/* <tfoot>
                <tr className="text-secondaryColor">
                  <th>Sr. No</th>
                  <th>Title</th>
                  <th>Sector</th>
                  <th>Company</th>
                  <th>Skills</th>
                  <th>Location</th>
                  <th>Action</th>
                </tr>
              </tfoot> */}
            </table>
          </div>
        </div>
      </section>
    </>
  );
}

export default Home;
