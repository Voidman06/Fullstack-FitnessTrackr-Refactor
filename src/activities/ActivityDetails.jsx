import { useParams, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { useAuth } from "../auth/AuthContext";
import { getActivity, deleteActivity } from "../api/activities";

const API = import.meta.env.VITE_API;

export default function ActivityDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { token } = useAuth();

  const [activity, setActivity] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function fetch() {
      try {
        const data = await getActivity(token, id);
        setActivity(data);
      } catch (error) {
        console.error(error);
      }
    }
    fetch();
  }, [id, token]);

  const handleDelete = async () => {
    try {
      await deleteActivity(token, activity.id);
      navigate("/activities");
    } catch (err) {
      console.error(err);
      setError("Failed to delete activity. Does the activity still exist?");
    }
  };

  if (error) return <p>Error: {error}</p>;
  if (!activity) return <p>Loading...</p>;

  return (
    <section>
      <h1>{activity.name}</h1>
      <ul>
        <p>Description: {activity.description}</p>
        {token && (
          <button onClick={() => handleDelete(token, activity.id)}>
            Delete Activity
          </button>
        )}
      </ul>
    </section>
  );
}
