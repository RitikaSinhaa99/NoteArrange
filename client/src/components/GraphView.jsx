import React, { useEffect, useState, useRef } from "react";
import ForceGraph2D from "react-force-graph-2d";
import io from "socket.io-client";
import axios from "axios";

const API_URL = "http://localhost:5000/api/graph";
const SOCKET_URL = "http://localhost:5000";

export default function GraphView() {
  const [graphData, setGraphData] = useState({ nodes: [], links: [] });
  const fgRef = useRef(null);
  const socketRef = useRef(null);

  const token = localStorage.getItem("token");

  // ------------------------ FETCH GRAPH DATA ------------------------
  useEffect(() => {
    if (!token) return;

    axios
      .get(API_URL, {
        headers: { Authorization: `Bearer ${token}` },
      })
      .then((res) => {
        setGraphData(res.data);
      })
      .catch((err) => console.error("Graph load error:", err));
  }, [token]);

  // ------------------------ SOCKET SETUP ------------------------
  useEffect(() => {
    if (!token) return;

    const socket = io(SOCKET_URL, {
      auth: { token },
    });

    socketRef.current = socket;

    socket.emit("join-graph");

    socket.on("graph-updated", (payload) => {
      setGraphData((prev) => {
        const updated = {
          nodes: [...prev.nodes],
          links: [...prev.links],
        };

        // Move node
        if (payload.type === "node-moved") {
          const node = updated.nodes.find((n) => n.id === payload.noteId);
          if (node) {
            node.x = payload.position.x;
            node.y = payload.position.y;
            node.z = payload.position.z;
          }
        }

        // Create node
        if (payload.type === "node-created") {
          if (!updated.nodes.some((n) => n.id === payload.node.id)) {
            updated.nodes.push({
              id: payload.node.id,
              title: payload.node.title,
              x: payload.node.position.x,
              y: payload.node.position.y,
            });
          }
        }

        // Create link
        if (payload.type === "link-created") {
          const exists = updated.links.some(
            (l) =>
              l.source === payload.sourceId &&
              l.target === payload.targetId
          );
          if (!exists) {
            updated.links.push({
              source: payload.sourceId,
              target: payload.targetId,
            });
          }
        }

        return updated;
      });
    });

    return () => {
      socket.emit("leave-graph");
      socket.disconnect();
    };
  }, [token]);

  // ------------------------ NODE DRAG HANDLER ------------------------
  const handleNodeDragEnd = (node) => {
    if (!socketRef.current) return;

    socketRef.current.emit("graph-node-move", {
      noteId: node.id,
      position: {
        x: node.x,
        y: node.y,
        z: node.z || 0,
      },
    });
  };

  // ------------------------ RENDER ------------------------
  return (
    <div style={{ height: "90vh", paddingTop: "10px" }}>
      <h2 style={{ textAlign: "center", marginBottom: "10px" }}>
        Knowledge Graph Mode
      </h2>

      <ForceGraph2D
        ref={fgRef}
        graphData={graphData}
        onNodeDragEnd={handleNodeDragEnd}
        nodeLabel={(node) => node.title}
        nodeAutoColorBy="id"
        nodeCanvasObject={(node, ctx, scale) => {
          const label = node.title;
          const fontSize = 12 / scale;
          ctx.font = `${fontSize}px Sans-serif`;

          const textWidth = ctx.measureText(label).width;
          const padding = 6;
          const width = textWidth + padding * 2;
          const height = fontSize + padding * 2;

          ctx.fillStyle = "rgba(255,255,255,0.9)";
          ctx.fillRect(
            node.x - width / 2,
            node.y - height / 2,
            width,
            height
          );

          ctx.textAlign = "center";
          ctx.textBaseline = "middle";
          ctx.fillStyle = "#000";
          ctx.fillText(label, node.x, node.y);
        }}
      />
    </div>
  );
}
