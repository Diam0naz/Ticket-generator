import { useState, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { LuUpload } from "react-icons/lu";

const TicketForm = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    eventName: "",
    eventDate: "",
    eventTime: "",
    eventVenue: "",
    attendeeName: "",
    attendeeEmail: "",
    ticketType: "General",
    seatNumber: "",
  });

  const [photo, setPhoto] = useState(null);
  const [photoPreview, setPhotoPreview] = useState(null);
  const [isDragging, setIsDragging] = useState(false);
  const fileInputRef = useRef(null);

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const processFile = (file) => {
    if (!file || !file.type.startsWith("image/")) return;
    setPhoto(file);
    setPhotoPreview(URL.createObjectURL(file));
  };

  const handleDragEnter = (e) => { e.preventDefault(); e.stopPropagation(); setIsDragging(true); };
  const handleDragLeave = (e) => { e.preventDefault(); e.stopPropagation(); if (e.target === e.currentTarget) setIsDragging(false); };
  const handleDragOver = (e) => { e.preventDefault(); e.stopPropagation(); };
  const handleDrop = (e) => {
    e.preventDefault(); e.stopPropagation(); setIsDragging(false);
    const file = e.dataTransfer.files[0];
    processFile(file);
  };
  const handleFileSelect = (e) => processFile(e.target.files[0]);

  const handleSubmit = (e) => {
    e.preventDefault();
    navigate("/preview", { state: { formData, photoPreview } });
  };

  const inputClass =
    "w-full border border-gray-300 rounded-lg px-4 py-2.5 text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-400 transition";

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-50 py-10 px-4">
      <div className="max-w-2xl mx-auto bg-white rounded-2xl shadow-xl p-8">
        <h2 className="text-3xl font-extrabold text-gray-800 mb-2">Create Ticket</h2>
        <p className="text-gray-400 mb-8 text-sm">Fill in the details below to generate your event ticket.</p>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Event Details */}
          <fieldset className="space-y-4">
            <legend className="text-sm font-semibold text-blue-600 uppercase tracking-wide mb-2">
              Event Details
            </legend>
            <div>
              <label className="block text-sm font-medium text-gray-600 mb-1">Event Name *</label>
              <input name="eventName" value={formData.eventName} onChange={handleChange} required placeholder="e.g. Tech Summit 2025" className={inputClass} />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-600 mb-1">Date *</label>
                <input type="date" name="eventDate" value={formData.eventDate} onChange={handleChange} required className={inputClass} />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-600 mb-1">Time *</label>
                <input type="time" name="eventTime" value={formData.eventTime} onChange={handleChange} required className={inputClass} />
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-600 mb-1">Venue *</label>
              <input name="eventVenue" value={formData.eventVenue} onChange={handleChange} required placeholder="e.g. Grand Hall, Lagos" className={inputClass} />
            </div>
          </fieldset>

          {/* Attendee Details */}
          <fieldset className="space-y-4">
            <legend className="text-sm font-semibold text-purple-600 uppercase tracking-wide mb-2">
              Attendee Details
            </legend>
            <div>
              <label className="block text-sm font-medium text-gray-600 mb-1">Full Name *</label>
              <input name="attendeeName" value={formData.attendeeName} onChange={handleChange} required placeholder="e.g. John Doe" className={inputClass} />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-600 mb-1">Email *</label>
              <input type="email" name="attendeeEmail" value={formData.attendeeEmail} onChange={handleChange} required placeholder="e.g. john@example.com" className={inputClass} />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-600 mb-1">Ticket Type</label>
                <select name="ticketType" value={formData.ticketType} onChange={handleChange} className={inputClass}>
                  <option>General</option>
                  <option>VIP</option>
                  <option>VVIP</option>
                  <option>Student</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-600 mb-1">Seat / Ref No.</label>
                <input name="seatNumber" value={formData.seatNumber} onChange={handleChange} placeholder="e.g. A12" className={inputClass} />
              </div>
            </div>
          </fieldset>

          {/* Photo Upload */}
          <fieldset>
            <legend className="text-sm font-semibold text-green-600 uppercase tracking-wide mb-2">
              Attendee Photo (optional)
            </legend>
            <div
              className={`flex flex-col items-center justify-center p-6 border-2 border-dashed rounded-xl cursor-pointer transition-all duration-200 ${
                isDragging ? "border-blue-500 bg-blue-50" : "border-gray-300 bg-gray-50"
              } hover:border-blue-400`}
              onDragEnter={handleDragEnter}
              onDragLeave={handleDragLeave}
              onDragOver={handleDragOver}
              onDrop={handleDrop}
              onClick={() => fileInputRef.current.click()}>
              <input type="file" ref={fileInputRef} onChange={handleFileSelect} accept="image/*" className="hidden" aria-hidden="true" />
              {photoPreview ? (
                <img src={photoPreview} alt="Preview" className="w-24 h-24 rounded-full object-cover border-4 border-blue-300 shadow" />
              ) : (
                <>
                  <LuUpload className={`text-4xl mb-2 ${isDragging ? "text-blue-500" : "text-gray-400"}`} />
                  <p className="text-gray-500 text-sm">Drag & drop or click to upload a photo</p>
                </>
              )}
            </div>
            {photoPreview && (
              <button type="button" onClick={() => { setPhoto(null); setPhotoPreview(null); }} className="mt-2 text-sm text-red-500 hover:text-red-700">
                Remove photo
              </button>
            )}
          </fieldset>

          <button
            type="submit"
            className="w-full py-3 bg-blue-600 text-white font-bold rounded-xl shadow hover:bg-blue-700 transition-all duration-200 hover:scale-[1.02]">
            Preview Ticket →
          </button>
        </form>
      </div>
    </div>
  );
};

export default TicketForm;
