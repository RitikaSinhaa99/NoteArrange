import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "./Dashboard.css";

const Dashboard = () => {
  const [notes, setNotes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [userName, setUserName] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem("token");
    const user = JSON.parse(localStorage.getItem("user") || "{}");

    if (!token) {
      navigate("/login");
      return;
    }

    setUserName(user.name || "User");
    fetchNotes(token);
  }, [navigate]);

  const fetchNotes = async (token) => {
    try {
      const response = await fetch("http://localhost:5000/notes", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      const data = await response.json();
      setNotes(data.notes || []);
      setLoading(false);
    } catch (error) {
      console.error("Error fetching notes:", error);
      setLoading(false);
    }
  };

  const createNewNote = async () => {
    const token = localStorage.getItem("token");

    try {
      const response = await fetch("http://localhost:5000/notes", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          title: "Untitled Note",
          content: "",
        }),
      });

      const data = await response.json();

      if (data.note) {
        navigate(`/note/${data.note._id}`);
      }
    } catch (error) {
      console.error("Error creating note:", error);
    }
  };

  const deleteNote = async (noteId, e) => {
    e.stopPropagation();
    const token = localStorage.getItem("token");

    if (!window.confirm("Are you sure you want to delete this note?")) return;

    try {
      await fetch(`http://localhost:5000/notes/${noteId}`, {
        method: "DELETE",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      setNotes(notes.filter((note) => note._id !== noteId));
    } catch (error) {
      console.error("Error deleting note:", error);
    }
  };

  const logoutUser = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/login");
  };

  const formatDate = (date) => {
    return new Date(date).toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
    });
  };

  if (loading) {
    return (
      <div className="dashboard-container">
        <div className="loading">Loading your workspace...</div>
      </div>
    );
  }

  return (
    <div className="dashboard-container">
      {/* Apple-style floating header */}
      <div className="dashboard-header">
        <div className="header-left">
          <h1>Your Notes</h1>
          <p>Welcome back, {userName} 👋</p>
        </div>

        <div className="header-right">
          <button className="btn-new-note" onClick={createNewNote}>
            + New Note
          </button>

          <button
            className="btn-graph"
            onClick={() => navigate("/graph")}
          >
            Knowledge Graph
          </button>

          <button className="btn-logout" onClick={logoutUser}>
            Logout
          </button>
        </div>
      </div>

      {/* Empty State */}
      {notes.length === 0 ? (
        <div className="notes-grid">
          <div className="empty-state">
            <div className="empty-icon">📝</div>
            <h3>No notes yet</h3>
            <p>Create your first note and start writing!</p>
            <button className="btn-create-first" onClick={createNewNote}>
              Create Note
            </button>
          </div>
        </div>
      ) : (
        <div className="notes-grid">
          {notes.map((note) => (
            <div
              key={note._id}
              className="note-card"
              onClick={() => navigate(`/note/${note._id}`)}
            >
              <div className="note-card-header">
                <h3>{note.title || "Untitled Note"}</h3>

                <button
                  className="btn-delete"
                  onClick={(e) => deleteNote(note._id, e)}
                >
                  🗑️
                </button>
              </div>

              <p className="note-preview">
                {note.content
                  ? note.content.slice(0, 140) + "..."
                  : "No content yet..."}
              </p>

              <div className="note-footer">
                <span className="note-date">{formatDate(note.updatedAt)}</span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Dashboard;
