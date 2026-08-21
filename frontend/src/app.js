import React, { useState } from "react";
import Login from "./components/Login";
import Register from "./components/Register";
import Dashboard from "./components/Dashboard";

function App() {
    const [user, setUser] = useState(null);
    const [showRegister, setShowRegister] = useState(false);

    // User successfully logged in
    const handleLogin = (userData) => {
        setUser(userData);
    };

    // User logged out
    const handleLogout = () => {
        setUser(null);
    };

    // If user is logged in → Dashboard
    if (user) {
        return (
            <Dashboard
                user={user}
                onLogout={handleLogout}
            />
        );
    }

    // If user wants registration → Register
    if (showRegister) {
        return (
            <Register
                onLogin={() => setShowRegister(false)}
            />
        );
    }

    // Otherwise → Login
    return (
        <Login
            onLogin={handleLogin}
            onRegister={() => setShowRegister(true)}
        />
    );
}

export default App;