import { useState } from "react";
import "./css/CreateTrip.css";

const CreateTrip = () => {
  const [formData, setFormData] = useState({
    name: "",
    destination: "",
    startDate: "",
    endDate: "",
    budget: "",
    travelType: "Solo",
    description: ""
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const token = localStorage.getItem("token");
    if (!token) {
      alert("Please login first");
      return;
    }

    // Validate required fields before sending
    const { name, destination, startDate, endDate, budget } = formData;
    if (!name || !destination || !startDate || !endDate || !budget) {
      alert("Please fill in all required fields");
      return;
    }

    try {
      console.log("Sending data:", formData);

      const response = await fetch("https://travel-planner-server-jkeo.onrender.com/api/trips/create", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${token}`,
        },
        body: JSON.stringify(formData)
      });

      const data = await response.json();
      console.log("Response:", data);

      if (response.ok && data.success) {
        alert("Trip created successfully!");
        setFormData({
          name: "",
          destination: "",
          startDate: "",
          endDate: "",
          budget: "",
          travelType: "Solo",
          description: ""
        });
      } else {
        // Show detailed error if available
        const msg = data.message || data.error || "Unknown error";
        alert("Failed to create trip: " + msg);
      }
    } catch (err) {
      console.error("Frontend Error:", err);
      alert("Error creating trip: " + err.message);
    }
  };

  return (
    <div className="trip-bg">
      <h2 className="page-title">Create Your Trip</h2>

      <form onSubmit={handleSubmit}>
        <div className="trip-grid">

          <div className="trip-card">
            <label>Trip Name</label>
            <input type="text" name="name" value={formData.name} onChange={handleChange} placeholder="Goa Vacation" required />
          </div>

          <div className="trip-card">
            <label>Destination</label>
            <input type="text" name="destination" value={formData.destination} onChange={handleChange} placeholder="Goa, India" required />
          </div>

          <div className="trip-card">
            <label>Start Date</label>
            <input type="date" name="startDate" value={formData.startDate} onChange={handleChange} required />
          </div>

          <div className="trip-card">
            <label>End Date</label>
            <input type="date" name="endDate" value={formData.endDate} onChange={handleChange} required />
          </div>

          <div className="trip-card">
            <label>Budget</label>
            <input type="number" name="budget" value={formData.budget} onChange={handleChange} placeholder="15000" required />
          </div>

          <div className="trip-card">
            <label>Travel Type</label>
            <select name="travelType" value={formData.travelType} onChange={handleChange}>
              <option>Solo</option>
              <option>Friends</option>
              <option>Family</option>
              <option>Couple</option>
            </select>
          </div>

          <div className="trip-card wide">
            <label>Description</label>
            <textarea name="description" value={formData.description} onChange={handleChange} placeholder="Write about your trip..." />
          </div>

        </div>

        <button type="submit" className="create-btn">Create Trip</button>
      </form>
    </div>
  );
};

export default CreateTrip;
