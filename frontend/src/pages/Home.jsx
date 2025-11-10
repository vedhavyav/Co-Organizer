import React from "react";
import NavBar from "../components/NavBar";
import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";
function Home() {
    const {user} = useAuth(); 
    const navigate = useNavigate(); 
    const handleGetStarted = () => {
        if (user){
            navigate("/dashboard"); 
        }else {
            navigate("login")
        }
    }; 
    return (
        <div> 
            <NavBar />
            
            <section className="bg-gray-100 text-center py-32 px-6">
                <h1 className="text-4xl md:text-6xl font-bold text-gray-900"> Organize Smarter with <span className="text-blue-600"> Co-Organizer</span></h1>
                <p className="mt-6 text-lg text-gray-600 max-w-2xl mx-auto">
                    Your Personal hub managing tasks, notes, and projects - all in one place.
                </p>
                <button className="mt-8 px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700" onClick={handleGetStarted}>Get Started</button>
            </section>
            
          

            <section className="py-16 px-6 bg-white">
                <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">
                    Why Choose Co-Organizer?
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
                 <div className="bg-gray-50 p-6 rounded-xl shadow hover:shadow-lg border border-teal-600 border-opacity-50">
                        <h3 className="text-xl font-semibold mb-2">📅 Task Management</h3>
                        <p className="text-gray-600">
                            Stay on top of your schedule with smart reminders and to-do tracking.
                        </p>
                    </div>
                    <div className="bg-gray-50 p-6 rounded-xl shadow hover:shadow-lg border border-teal-600 border-opacity-50">
                        <h3 className="text-xl font-semibold mb-2">📝 Notes</h3>
                        <p className="text-gray-600">
                            Capture ideas instantly and keep them neatly organized.
                        </p>
                    </div>
                    <div className="bg-gray-50 p-6 rounded-xl shadow hover:shadow-lg border border-teal-600 border-opacity-50">
                        <h3 className="text-xl font-semibold mb-2">🤝 Collaboration</h3>
                        <p className="text-gray-600">
                            Share projects and work together with your team in real-time.
                        </p>
                    </div>
                </div>
            </section>
          
          

            <footer className="bg-gray-900 text-white text-center py-6 mt-12">
                <p>&copy; {new Date().getFullYear()} Co-Organizer. All rights reserved.</p>
            </footer>

        </div>
    );
}
export default Home; 