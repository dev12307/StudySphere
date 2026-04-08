import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const Register = () => {
    const [credentials, setCredentials] = useState({ username: "", password: "", role: "user" });
    const navigate = useNavigate();

    const handleChange = (e) => {
        setCredentials((prev) => ({ ...prev, [e.target.id]: e.target.value }));
    };

    const handleClick = async (e) => {
        e.preventDefault();
        try {
            await axios.post("http://localhost:5001/api/auth/register", credentials);
            navigate("/login");
        } catch (err) {
            console.error(err);
        }
    };

    return (
        <div className="container mt-5">
            <h2 className="text-center">Register</h2>
            <div className="row justify-content-center">
                <div className="col-md-6">
                    <form>
                        <div className="mb-3">
                            <label className="form-label">Username</label>
                            <input type="text" className="form-control" id="username" onChange={handleChange} />
                        </div>
                        <div className="mb-3">
                            <label className="form-label">Password</label>
                            <input type="password" className="form-control" id="password" onChange={handleChange} />
                        </div>
                        {/* Optional role selection, usually users register as 'user' by default */}
                        {/* 
                        <div className="mb-3">
                            <select className="form-select" id="role" onChange={handleChange}>
                                <option value="user">User</option>
                                <option value="admin">Admin</option>
                            </select>
                        </div> 
                        */}
                        <button onClick={handleClick} className="btn btn-success w-100">Register</button>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default Register;
