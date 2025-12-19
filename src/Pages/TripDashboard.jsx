import { useParams } from "react-router-dom";
import { useState, useEffect } from "react";
import "./css/TripDashboard.css";

export default function TripDashboard() {
  const { id } = useParams();

  const [days, setDays] = useState([
    { day: 1, activities: [] },
    { day: 2, activities: [] },
  ]);

  const [activity, setActivity] = useState("");
  const [cost, setCost] = useState("");

  useEffect(() => {
    fetchActivities();
  }, [id]);

  const fetchActivities = async () => {
    try {
      const token = localStorage.getItem('token');
      const response = await fetch(`https://travel-planner-server-jkeo.onrender.com/api/activities/${id}`, {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });
      
      const data = await response.json();
      if (data.success) {
        const groupedActivities = data.data.reduce((acc, act) => {
          const dayIndex = act.day - 1;
          if (!acc[dayIndex]) acc[dayIndex] = { day: act.day, activities: [] };
          acc[dayIndex].activities.push(act);
          return acc;
        }, {});
        
        const updatedDays = [1, 2].map(dayNum => 
          groupedActivities[dayNum - 1] || { day: dayNum, activities: [] }
        );
        setDays(updatedDays);
      }
    } catch (error) {
      console.error('Error fetching activities:', error);
    }
  };

  const addActivity = async (dayIndex) => {
    if (!activity || !cost) return;

    try {
      const token = localStorage.getItem('token');
      const response = await fetch(`https://travel-planner-server-jkeo.onrender.com/api/activities/${id}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({
          day: dayIndex + 1,
          title: activity,
          cost: Number(cost)
        })
      });
      
      if (response.ok) {
        fetchActivities();
        setActivity("");
        setCost("");
      }
    } catch (error) {
      console.error('Error adding activity:', error);
    }
  };

  const toggleDone = async (dayIndex, actIndex) => {
    const activityToUpdate = days[dayIndex].activities[actIndex];
    
    try {
      const token = localStorage.getItem('token');
      await fetch(`https://travel-planner-server-jkeo.onrender.com/api/activities/${activityToUpdate._id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({
          done: !activityToUpdate.done
        })
      });
      
      fetchActivities();
    } catch (error) {
      console.error('Error updating activity:', error);
    }
  };

  const totalSpent = days.reduce(
    (sum, d) =>
      sum +
      d.activities.reduce(
        (s, a) => (a.done ? s + a.cost : s),
        0
      ),
    0
  );

  return (
    <div className="dashboard">
      <h2>Trip Dashboard</h2>

      <p className="budget">Total Spent: ₹{totalSpent}</p>

      {days.map((day, dayIndex) => (
        <div key={day.day} className="day-card">
          <h3>Day {day.day}</h3>

          <div className="add-row">
            <input
              type="text"
              placeholder="Activity"
              value={activity}
              onChange={(e) => setActivity(e.target.value)}
            />
            <input
              type="number"
              placeholder="Cost"
              value={cost}
              onChange={(e) => setCost(e.target.value)}
            />
            <button onClick={() => addActivity(dayIndex)}>Add</button>
          </div>

          {day.activities.map((act, actIndex) => (
            <div key={actIndex} className="activity">
              <input
                type="checkbox"
                checked={act.done}
                onChange={() =>
                  toggleDone(dayIndex, actIndex)
                }
              />
              <span>
                {act.title} – ₹{act.cost}
              </span>
            </div>
          ))}
        </div>
      ))}
    </div>
  );
}
