import React, { useState, useEffect } from "react";

// Login component
function Login({ isLoggedIn, toggleLogin }) {
    return (
        <div style={cardStyle}>
            <h2>{isLoggedIn ? "Welcome User" : "Please Login"}</h2>
            <button onClick={toggleLogin}>{isLoggedIn ? "Logout" : "Login"}</button>
        </div>
    );
}

// TodoList component
function TodoList() {
    const [tasks, setTasks] = useState([
        { id: 1, text: "Study React", completed: false },
        { id: 2, text: "Build a small project", completed: false },
        { id: 3, text: "Read docs", completed: false },
    ]);

    const toggle = (id) => {
        setTasks((prev) =>
            prev.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t))
        );
    };

    return (
        <div style={cardStyle}>
            <h3>Todo List</h3>
            <ul style={{ listStyle: "none", padding: 0 }}>
                {tasks.map((task) => (
                    <li key={task.id} style={{ marginBottom: 8 }}>
                        <label>
                            <input
                                type="checkbox"
                                checked={task.completed}
                                onChange={() => toggle(task.id)}
                            />
                            <span
                                style={{
                                    textDecoration: task.completed ? "line-through" : "none",
                                    marginLeft: 8,
                                }}
                            >
                                {task.text}
                            </span>
                        </label>
                    </li>
                ))}
            </ul>
        </div>
    );
}

// SimpleForm component
function SimpleForm() {
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");

    const handleSubmit = (e) => {
        e.preventDefault();
        alert(`Name: ${name}\nEmail: ${email}`);
        setName("");
        setEmail("");
    };

    return (
        <div style={cardStyle}>
            <h3>Simple Form</h3>
            <form onSubmit={handleSubmit}>
                <input
                    placeholder="Name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                />
                <br />
                <input
                    placeholder="Email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    style={{ marginTop: 8 }}
                />
                <br />
                <button type="submit" style={{ marginTop: 8 }}>
                    Submit
                </button>
            </form>
        </div>
    );
}

// Timer component
function Timer() {
    const [count, setCount] = useState(0);

    useEffect(() => {
        console.log("Timer useEffect — count changed:", count);
    }, [count]);

    return (
        <div style={cardStyle}>
            <h3>Timer / Click Counter</h3>
            <p>Button clicked: {count}</p>
            <button onClick={() => setCount((c) => c + 1)}>Click me</button>
        </div>
    );
}

const cardStyle = {
    border: "1px solid #ddd",
    padding: 12,
    borderRadius: 6,
    marginBottom: 12,
};

export default function App() {
    const [isLoggedIn, setIsLoggedIn] = useState(false);
    const toggleLogin = () => setIsLoggedIn((v) => !v);

    return (
        <div style={{ maxWidth: 600, margin: "20px auto", fontFamily: "sans-serif" }}>
            <h1>Week-2 Assignment</h1>

            <Login isLoggedIn={isLoggedIn} toggleLogin={toggleLogin} />

            <TodoList />

            <SimpleForm />

            <Timer />

            <footer style={{ marginTop: 20, color: "#666" }}>
                Open console to see useEffect logs for Timer.
            </footer>
        </div>
    );
}
