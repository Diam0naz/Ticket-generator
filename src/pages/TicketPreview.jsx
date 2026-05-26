import { useLocation, useNavigate } from "react-router-dom";
import { useRef } from "react";
import { LuTicket, LuCalendar, LuClock, LuMapPin, LuMail, LuUser } from "react-icons/lu";

const TicketPreview = () => {
  const { state } = useLocation();
  const navigate = useNavigate();
  const ticketRef = useRef(null);

  // Redirect if accessed directly without form data
  if (!state?.formData) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center gap-4 bg-gradient-to-br from-blue-50 to-purple-50">
        <p className="text-gray-500 text-lg">No ticket data found.</p>
        <button onClick={() => navigate("/form")} className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700">
          Go to Form
        </button>
      </div>
    );
  }

  const { formData, photoPreview } = state;

  const ticketTypeColors = {
    General: "bg-blue-600",
    VIP: "bg-purple-600",
    VVIP: "bg-yellow-500",
    Student: "bg-green-600",
  };
  const badgeColor = ticketTypeColors[formData.ticketType] || "bg-blue-600";

  const handlePrint = () => window.print();

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-50 py-10 px-4">
      <div className="max-w-2xl mx-auto">
        <h2 className="text-3xl font-extrabold text-gray-800 mb-2 text-center">Your Ticket</h2>
        <p className="text-gray-400 text-sm text-center mb-8">Review your ticket below. Print or go back to edit.</p>

        {/* Ticket Card */}
        <div
          ref={ticketRef}
          className="bg-white rounded-2xl shadow-2xl overflow-hidden border border-gray-100 print:shadow-none">
          {/* Header */}
          <div className="bg-gradient-to-r from-blue-600 to-purple-600 px-8 py-6 flex items-center justify-between">
            <div>
              <p className="text-blue-100 text-xs uppercase tracking-widest mb-1">Event Ticket</p>
              <h3 className="text-white text-2xl font-extrabold leading-tight">{formData.eventName}</h3>
            </div>
            <LuTicket className="text-white text-5xl opacity-80" />
          </div>

          {/* Body */}
          <div className="px-8 py-6 flex gap-6">
            {/* Photo */}
            <div className="flex-shrink-0">
              {photoPreview ? (
                <img src={photoPreview} alt="Attendee" className="w-20 h-20 rounded-full object-cover border-4 border-blue-200 shadow" />
              ) : (
                <div className="w-20 h-20 rounded-full bg-blue-100 flex items-center justify-center border-4 border-blue-200">
                  <LuUser className="text-blue-400 text-3xl" />
                </div>
              )}
              <span className={`mt-2 block text-center text-xs font-bold text-white px-2 py-0.5 rounded-full ${badgeColor}`}>
                {formData.ticketType}
              </span>
            </div>

            {/* Details */}
            <div className="flex-1 space-y-3">
              <div className="flex items-center gap-2 text-gray-700">
                <LuUser className="text-blue-500 flex-shrink-0" />
                <div>
                  <p className="text-xs text-gray-400">Attendee</p>
                  <p className="font-semibold">{formData.attendeeName}</p>
                </div>
              </div>
              <div className="flex items-center gap-2 text-gray-700">
                <LuMail className="text-blue-500 flex-shrink-0" />
                <div>
                  <p className="text-xs text-gray-400">Email</p>
                  <p className="font-semibold text-sm">{formData.attendeeEmail}</p>
                </div>
              </div>
              <div className="flex items-center gap-2 text-gray-700">
                <LuCalendar className="text-purple-500 flex-shrink-0" />
                <div>
                  <p className="text-xs text-gray-400">Date</p>
                  <p className="font-semibold">{new Date(formData.eventDate).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" })}</p>
                </div>
              </div>
              <div className="flex items-center gap-2 text-gray-700">
                <LuClock className="text-purple-500 flex-shrink-0" />
                <div>
                  <p className="text-xs text-gray-400">Time</p>
                  <p className="font-semibold">{formData.eventTime}</p>
                </div>
              </div>
              <div className="flex items-center gap-2 text-gray-700">
                <LuMapPin className="text-red-400 flex-shrink-0" />
                <div>
                  <p className="text-xs text-gray-400">Venue</p>
                  <p className="font-semibold">{formData.eventVenue}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Footer */}
          <div className="border-t border-dashed border-gray-200 px-8 py-4 flex items-center justify-between bg-gray-50">
            <div>
              <p className="text-xs text-gray-400">Seat / Ref</p>
              <p className="font-bold text-gray-700">{formData.seatNumber || "—"}</p>
            </div>
            <div className="text-right">
              <p className="text-xs text-gray-400">Ticket ID</p>
              <p className="font-mono text-xs text-gray-500">
                {Math.random().toString(36).substring(2, 10).toUpperCase()}
              </p>
            </div>
          </div>
        </div>

        {/* Actions */}
        <div className="flex gap-4 mt-8 print:hidden">
          <button
            onClick={() => navigate("/form", { state: { formData, photoPreview } })}
            className="flex-1 py-3 border-2 border-blue-600 text-blue-600 font-bold rounded-xl hover:bg-blue-50 transition-all duration-200">
            ← Edit Ticket
          </button>
          <button
            onClick={handlePrint}
            className="flex-1 py-3 bg-blue-600 text-white font-bold rounded-xl shadow hover:bg-blue-700 transition-all duration-200 hover:scale-[1.02]">
            Print / Save
          </button>
        </div>

        <button
          onClick={() => navigate("/")}
          className="w-full mt-3 py-2.5 text-gray-400 hover:text-gray-600 text-sm transition-colors print:hidden">
          ← Back to Home
        </button>
      </div>
    </div>
  );
};

export default TicketPreview;
