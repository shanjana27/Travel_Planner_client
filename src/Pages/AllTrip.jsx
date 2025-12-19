import { useEffect, useState } from "react";
import axios from "axios";
import "./css/AllTrips.css";
import { useNavigate } from "react-router-dom";

const AllTrip = () => {
  const [trips, setTrips] = useState([]);
  const [editTrip, setEditTrip] = useState(null);

  const navigate = useNavigate();

  useEffect(() => {
    fetchTrips();
  }, []);

  const fetchTrips = async () => {
    try {
      const token = localStorage.getItem('token');
      if (!token) {
        alert('Please login first');
        navigate('/login');
        return;
      }
      
      const res = await axios.get("https://travel-planner-server-jkeo.onrender.com/api/trips", {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });
      setTrips(res.data.data);
    } catch (err) {
      console.error(err);
      if (err.response?.status === 401) {
        alert('Session expired. Please login again.');
        localStorage.removeItem('token');
        navigate('/login');
      }
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this trip?")) return;
    try {
      const token = localStorage.getItem('token');
      await axios.delete(`https://travel-planner-server-jkeo.onrender.com/api/trips/${id}`, {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });
      fetchTrips();
    } catch (err) {
      console.error(err);
    }
  };

  const handleUpdate = async () => {
    try {
      const token = localStorage.getItem('token');
      await axios.put(
        `https://travel-planner-server-jkeo.onrender.com/api/trips/${editTrip._id}`,
        editTrip,
        {
          headers: {
            'Authorization': `Bearer ${token}`
          }
        }
      );
      setEditTrip(null);
      fetchTrips();
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="alltrip-wrapper">
      {/* Background Section */}
      <div className="alltrip-bg">
        <h2 className="page-title">Your Travel Plans</h2>

        <div className="trip-grid">
          {trips.map((trip) => (
            <div className="trip-card" key={trip._id}>
              <h3>{trip.name}</h3>

              <p><b>📍</b> {trip.destination}</p>
              <p><b>🗓</b> {trip.startDate} - {trip.endDate}</p>
              <p><b>💰</b> ₹{trip.budget}</p>
              <p><b>🧳</b> {trip.travelType}</p>
              <p className="desc">{trip.description}</p>

              <div className="btn-group">
                <button
                  className="view-btn"
                  onClick={() => navigate(`/trip/${trip._id}`)}
                >
                  View
                </button>

                <button
                  className="edit-btn"
                  onClick={() => setEditTrip(trip)}
                >
                  Edit
                </button>

                <button
                  className="delete-btn"
                  onClick={() => handleDelete(trip._id)}
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* EDIT MODAL */}
      {editTrip && (
        <div className="edit-overlay">
          <div className="edit-modal">
            <h3>Edit Trip</h3>

            <input
              type="text"
              value={editTrip.name}
              onChange={(e) =>
                setEditTrip({ ...editTrip, name: e.target.value })
              }
              placeholder="Trip Name"
            />

            <input
              type="text"
              value={editTrip.destination}
              onChange={(e) =>
                setEditTrip({ ...editTrip, destination: e.target.value })
              }
              placeholder="Destination"
            />

            <input
              type="number"
              value={editTrip.budget}
              onChange={(e) =>
                setEditTrip({ ...editTrip, budget: e.target.value })
              }
              placeholder="Budget"
            />

            <textarea
              value={editTrip.description}
              onChange={(e) =>
                setEditTrip({ ...editTrip, description: e.target.value })
              }
              placeholder="Description"
            />

            <div className="modal-buttons">
              <button className="save-btn" onClick={handleUpdate}>
                Save
              </button>
              <button
                className="cancel-btn"
                onClick={() => setEditTrip(null)}
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AllTrip;
