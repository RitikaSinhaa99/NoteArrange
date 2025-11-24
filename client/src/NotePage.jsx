import React, { useState, useEffect, useRef } from "react";
import { useParams, useNavigate } from "react-router-dom";
import io from "socket.io-client";
import "./NotePage.css";

export default function NotePage() {
    const { id } = useParams();
    const navigate = useNavigate();
    const [note, setNote] = useState({ title: "", content: "" });
    const [viewers, setViewers] = useState(0);
    const [onlineUsers, setOnlineUsers] = useState([]);
    const [isCreator, setIsCreator] = useState(false);
    const [loading, setLoading] = useState(true);
    const [isSaving, setIsSaving] = useState(false);

    const socketRef = useRef(null);
    const saveTimeoutRef = useRef(null);

    useEffect(() => {
        const token = localStorage.getItem("token");
        const user = JSON.parse(localStorage.getItem("user") || "{}");

        if (!token) {
            navigate("/login");
            return;
        }

        socketRef.current = io("http://localhost:5000");

        socketRef.current.emit("user-online", {
            id: user.id,
            name: user.name,
        });

        socketRef.current.emit("join-note", id);

        socketRef.current.on("online-users", (users) => {
            setOnlineUsers(users);
            setViewers(users.length);
        });

        socketRef.current.on("note-updated", (data) => {
            if (data.noteId === id) {
                setNote({ title: data.title, content: data.content });
            }
        });

        fetchNoteData(token, user.id);

        return () => {
            socketRef.current.emit("leave-note", id);
            socketRef.current.disconnect();
            if (saveTimeoutRef.current) clearTimeout(saveTimeoutRef.current);
        };
    }, [id]);

    const fetchNoteData = async (token, userId) => {
        const res = await fetch(`http://localhost:5000/notes/${id}`, {
            headers: { Authorization: `Bearer ${token}` },
        });

        const data = await res.json();

        if (data.note) {
            setNote({
                title: data.note.title,
                content: data.note.content,
            });
            setIsCreator(data.note.creatorId === userId);
        }
        setLoading(false);
    };

    const debouncedSave = (title, content) => {
        if (saveTimeoutRef.current) clearTimeout(saveTimeoutRef.current);

        setIsSaving(true);

        saveTimeoutRef.current = setTimeout(() => {
            socketRef.current.emit("note-update", {
                noteId: id,
                title,
                content,
            });
            setTimeout(() => setIsSaving(false), 300);
        }, 400);
    };

    if (loading) {
        return (
            <div className="note-loading">
                <div>Loading note...</div>
            </div>
        );
    }

    return (
        <div className="note-page">

            {/* Floating Header */}
            <div className="note-header">
                <button className="btn-back" onClick={() => navigate("/dashboard")}>
                    ← Back
                </button>

                <div className="note-status">
                    <div className="viewers-pill">
                        ● {viewers} online
                    </div>

                    {isCreator ? (
                        isSaving ? (
                            <div className="saving-pill">Saving...</div>
                        ) : (
                            <div className="saved-pill">✓ Saved</div>
                        )
                    ) : (
                        <div className="readonly-pill">Read Only</div>
                    )}
                </div>
            </div>

            {/* Glassmorphism Note Card */}
            <div className="note-card">
                <input
                    type="text"
                    className="note-title"
                    placeholder="Untitled Note"
                    value={note.title}
                    disabled={!isCreator}
                    onChange={(e) => {
                        const value = e.target.value;
                        setNote({ ...note, title: value });
                        debouncedSave(value, note.content);
                    }}
                />

                <textarea
                    className="note-editor"
                    placeholder="Start typing your note..."
                    value={note.content}
                    disabled={!isCreator}
                    onChange={(e) => {
                        const value = e.target.value;
                        setNote({ ...note, content: value });
                        debouncedSave(note.title, value);
                    }}
                />
            </div>

            {/* Online Users */}
            {onlineUsers.length > 0 && (
                <div className="online-users">
                    <h4>People Viewing</h4>
                    {onlineUsers.map((u, index) => (
                        <div key={index} className="user-row">
                            <div className="user-avatar">
                                {u.name?.charAt(0).toUpperCase()}
                            </div>
                            <span>{u.name}</span>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}
