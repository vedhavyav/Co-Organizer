import React from "react";

function About() {
  return (
    <>
      <section className="py-1 bg-gray-200 text-center">
        <div className="grid place-items-center h-screen bg-gray-100">
          <div className="bg-gray-50 py-32 px-10 rounded-xl shadow hover:shadow-xl w-2/3 text-center">
            <h1 className="text-4xl font-bold mb-4">About Co-Organizer</h1>
            <p>
              <span className="font-bold">Co-Organizer</span> is your smart
              companion for planning and managing events. Whether it's a college
              fest, team project or community gathering, we help you
              collaborate, stay organized, and make every event a success.
            </p>
          </div>
        </div>
      </section>
      <footer className="bg-gray-900 text-white text-center py-6 mt-12">
        <p>
          &copy; {new Date().getFullYear()} Co-Organizer. All rights reserved.
        </p>
      </footer>
    </>
  );
}
export default About;
