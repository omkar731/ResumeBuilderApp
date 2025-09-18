import { useEffect, useState } from "react";
import { getResumes, deleteResume } from "../api/resumeApi";

const ResumeList = ({ onSelect }) => {
  const [resumes, setResumes] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchResumes = async () => {
    try {
      const res = await getResumes();
      console.log("API response:", res.data);

      if (Array.isArray(res.data)) {
        setResumes(res.data);
      } else if (res.data) {
        setResumes([res.data]);
      } else {
        setResumes([]);
      }
    } catch (err) {
      console.error("Error fetching resumes:", err);
      setResumes([]);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (!id) {
      console.warn("Cannot delete resume: missing ID");
      return;
    }
    try {
      await deleteResume(id);
      fetchResumes(); // refresh after delete
    } catch (err) {
      console.error("Error deleting resume:", err);
    }
  };

  useEffect(() => {
    fetchResumes();
  }, []);

  if (loading) return <p>Loading resumes...</p>;

  return (
    <div className="resume-list">
      {Array.isArray(resumes) && resumes.length > 0 ? (
        resumes.map((r) => (
          <div key={r.id || Math.random()} style={{ marginBottom: "8px" }}>
            <span
              style={{ cursor: "pointer", marginRight: "10px" }}
              onClick={() => onSelect(r)}
            >
              {r.fullName} - {r.title || "No Title"}
            </span>
            <button
              onClick={() => handleDelete(r.id)}
              disabled={!r.id}
              title={!r.id ? "Cannot delete resume without ID" : "Delete"}
            >
              Delete
            </button>
          </div>
        ))
      ) : (
        <p>No resumes found.</p>
      )}
    </div>
  );
};

export default ResumeList;
