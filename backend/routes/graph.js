// backend/routes/graph.js
import express from "express";
import { ObjectId } from "mongodb";
import jwt from "jsonwebtoken";

const router = express.Router();

// auth middleware (built-in here because your backend has verifyToken inside index.js)
function verifyToken(req, res, next) {
    const token = req.headers.authorization?.split(" ")[1];

    if (!token) {
        return res.status(401).json({ message: "No token provided" });
    }

    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        req.user = decoded;
        next();
    } catch (error) {
        return res.status(401).json({ message: "Invalid token" });
    }
}

// GET /api/graph → get nodes + links
router.get("/", verifyToken, async (req, res) => {
    try {
        const db = req.app.locals.db;

        const notes = await db
            .collection("notes")
            .find({ creatorId: req.user.id })
            .toArray();

        const nodes = notes.map((n) => ({
            id: n._id.toString(),
            title: n.title,
            x: n.graphPosition?.x ?? null,
            y: n.graphPosition?.y ?? null,
            z: n.graphPosition?.z ?? null,
        }));

        const links = [];
        notes.forEach((note) => {
            if (Array.isArray(note.links)) {
                note.links.forEach((targetId) => {
                    links.push({
                        source: note._id.toString(),
                        target: targetId.toString(),
                    });
                });
            }
        });

        res.json({ nodes, links });
    } catch (error) {
        console.error("Graph route error:", error);
        res.status(500).json({ message: "Server error" });
    }
});

export default router;
