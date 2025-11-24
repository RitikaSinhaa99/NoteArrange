import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Login from './LoginPage';
import Signup from './SignupPage';
import Dashboard from './Dashboard';
import NotePage from './NotePage';
import './App.css';
import GraphView from "./components/GraphView";

function App() {
    return (
        <Router>
            <Routes>
                <Route path="/login" element={<Login />} />
                <Route path="/signup" element={<Signup />} />
                <Route path="/dashboard" element={<Dashboard />} />
                <Route path="/note/:id" element={<NotePage />} />
                <Route path="/" element={<Navigate to="/dashboard" replace />} />
                <Route path="/graph" element={<GraphView />} />

            </Routes>
        </Router>
    );
}

export default App;