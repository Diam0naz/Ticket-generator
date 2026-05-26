import { useNavigate } from "react-router-dom";
import { LuTicket, LuUpload, LuEye } from "react-icons/lu";

const Home = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-50 flex flex-col items-center justify-center p-6">
      <div className="max-w-2xl w-full text-center">
        <div className="flex justify-center mb-6">
          <LuTicket className="text-7xl text-blue-600" />
        </div>
        <h1 className="text-5xl font-extrabold text-gray-800 mb-4">
          Ticket Generator
        </h1>
        <p className="text-gray-500 text-lg mb-10">
          Upload your attendee data, generate professional event tickets, and
          preview them instantly.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-10">
          <div className="bg-white rounded-xl shadow p-6 flex flex-col items-center gap-3">
            <LuUpload className="text-4xl text-blue-500" />
            <h3 className="font-bold text-gray-700">Upload Data</h3>
            <p className="text-gray-400 text-sm text-center">
              Provide attendee info via form or file upload.
            </p>
          </div>
          <div className="bg-white rounded-xl shadow p-6 flex flex-col items-center gap-3">
            <LuTicket className="text-4xl text-purple-500" />
            <h3 className="font-bold text-gray-700">Generate Ticket</h3>
            <p className="text-gray-400 text-sm text-center">
              Fill in event details and generate your ticket.
            </p>
          </div>
          <div className="bg-white rounded-xl shadow p-6 flex flex-col items-center gap-3">
            <LuEye className="text-4xl text-green-500" />
            <h3 className="font-bold text-gray-700">Preview & Download</h3>
            <p className="text-gray-400 text-sm text-center">
              Preview your ticket and download it as an image.
            </p>
          </div>
        </div>

        <button
          onClick={() => navigate("/form")}
          className="px-10 py-4 bg-blue-600 text-white text-lg font-bold rounded-xl shadow-lg hover:bg-blue-700 transition-all duration-200 hover:scale-105">
          Get Started
        </button>
      </div>
    </div>
  );
};

export default Home;
