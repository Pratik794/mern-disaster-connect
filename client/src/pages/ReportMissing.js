import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { createMissingPerson } from "../redux/actions/missingPersonActions";

function ReportMissing() {
  const [formData, setFormData] = useState({
    name: "",
    age: "",
    gender: "",
    lastLocation: "",
    lastSeen: "",
    photo: "",
    description: "",
    contactPhone: "",
    contactEmail: "",
    disasterType: "",
  });

  const dispatch = useDispatch();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await dispatch(createMissingPerson(formData));
      setFormData({
        name: "",
        age: "",
        gender: "",
        lastLocation: "",
        lastSeen: "",
        photo: "",
        description: "",
        contactPhone: "",
        contactEmail: "",
        disasterType: "",
      });
      alert("Missing person reported successfully!");
    } catch (error) {
      alert("Failed to report missing person.");
    }
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <div className="py-10 bg-neutral-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-3xl font-extrabold text-neutral-900">
          Report Missing Person
        </h1>
        <form
          onSubmit={handleSubmit}
          className="bg-white p-6 rounded-lg shadow-sm mt-6"
        >
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label
                htmlFor="name"
                className="block text-sm font-medium text-neutral-700"
              >
                Name
              </label>
              <input
                id="name"
                name="name"
                type="text"
                value={formData.name}
                onChange={handleChange}
                className="border p-2 rounded w-full"
                required
              />
            </div>
            <div>
              <label
                htmlFor="age"
                className="block text-sm font-medium text-neutral-700"
              >
                Age
              </label>
              <input
                id="age"
                name="age"
                type="number"
                value={formData.age}
                onChange={handleChange}
                className="border p-2 rounded w-full"
              />
            </div>
            <div>
              <label
                htmlFor="gender"
                className="block text-sm font-medium text-neutral-700"
              >
                Gender
              </label>
              <select
                id="gender"
                name="gender"
                value={formData.gender}
                onChange={handleChange}
                className="border p-2 rounded w-full"
              >
                <option value="">Select gender</option>
                <option value="Male">Male</option>
                <option value="Female">Female</option>
                <option value="Other">Other</option>
              </select>
            </div>
            <div>
              <label
                htmlFor="lastLocation"
                className="block text-sm font-medium text-neutral-700"
              >
                Last Location
              </label>
              <input
                id="lastLocation"
                name="lastLocation"
                type="text"
                value={formData.lastLocation}
                onChange={handleChange}
                className="border p-2 rounded w-full"
                required
              />
            </div>
            <div>
              <label
                htmlFor="lastSeen"
                className="block text-sm font-medium text-neutral-700"
              >
                Last Seen
              </label>
              <input
                id="lastSeen"
                name="lastSeen"
                type="datetime-local"
                value={formData.lastSeen}
                onChange={handleChange}
                className="border p-2 rounded w-full"
                required
              />
            </div>
            <div>
              <label
                htmlFor="photo"
                className="block text-sm font-medium text-neutral-700"
              >
                Photo URL
              </label>
              <input
                id="photo"
                name="photo"
                type="url"
                value={formData.photo}
                onChange={handleChange}
                className="border p-2 rounded w-full"
              />
            </div>
            <div>
              <label
                htmlFor="description"
                className="block text-sm font-medium text-neutral-700"
              >
                Description
              </label>
              <textarea
                id="description"
                name="description"
                value={formData.description}
                onChange={handleChange}
                className="border p-2 rounded w-full"
              />
            </div>
            <div>
              <label
                htmlFor="contactPhone"
                className="block text-sm font-medium text-neutral-700"
              >
                Contact Phone
              </label>
              <input
                id="contactPhone"
                name="contactPhone"
                type="tel"
                value={formData.contactPhone}
                onChange={handleChange}
                className="border p-2 rounded w-full"
              />
            </div>
            <div>
              <label
                htmlFor="contactEmail"
                className="block text-sm font-medium text-neutral-700"
              >
                Contact Email
              </label>
              <input
                id="contactEmail"
                name="contactEmail"
                type="email"
                value={formData.contactEmail}
                onChange={handleChange}
                className="border p-2 rounded w-full"
              />
            </div>
            <div>
              <label
                htmlFor="disasterType"
                className="block text-sm font-medium text-neutral-700"
              >
                Disaster Type
              </label>
              <select
                id="disasterType"
                name="disasterType"
                value={formData.disasterType}
                onChange={handleChange}
                className="border p-2 rounded w-full"
                required
              >
                <option value="">Select disaster type</option>
                <option value="Hurricane">Hurricane</option>
                <option value="Flood">Flood</option>
                <option value="Earthquake">Earthquake</option>
                <option value="Wildfire">Wildfire</option>
                <option value="Tornado">Tornado</option>
                <option value="Tsunami">Tsunami</option>
                <option value="Other">Other</option>
              </select>
            </div>
          </div>
          <div className="mt-6">
            <button
              type="submit"
              className="bg-blue-600 text-white px-4 py-2 rounded"
            >
              Submit Report
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default ReportMissing;
