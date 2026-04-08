import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';

const UserDashboard = () => {
    const [subjects, setSubjects] = useState([]);
    const [searchTerm, setSearchTerm] = useState("");

    useEffect(() => {
        const fetchSubjects = async () => {
            try {
                const res = await axios.get("http://localhost:5001/api/subjects");
                setSubjects(res.data);
            } catch (err) {
                console.error(err);
            }
        };
        fetchSubjects();
    }, []);

    const filteredSubjects = subjects.filter(subject =>
        subject.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        (subject.course && subject.course.toLowerCase().includes(searchTerm.toLowerCase()))
    );

    return (
        <div className="container mt-5">
            <h2 className="text-center mb-4">User Dashboard</h2>

            {/* Search Bar */}
            <div className="row justify-content-center mb-5">
                <div className="col-md-8">
                    <input
                        type="text"
                        className="form-control form-control-lg"
                        placeholder="Search for subjects..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />
                </div>
            </div>

            {/* Subjects Grid */}
            <div className="row">
                {filteredSubjects.map(subject => (
                    <div className="col-md-4 mb-4" key={subject._id}>
                        <div className="card h-100 shadow-sm hover-effect overflow-hidden">
                            {subject.thumbnail ? (
                                <img src={subject.thumbnail} alt={subject.name} className="card-img-top object-fit-cover" style={{ height: subject.thumbnailSize ? `${subject.thumbnailSize}px` : '180px' }} />
                            ) : (
                                <div className="card-img-top bg-light d-flex align-items-center justify-content-center" style={{ height: subject.thumbnailSize ? `${subject.thumbnailSize}px` : '180px' }}>
                                    <span className="text-muted fs-4">{subject.name.charAt(0)}</span>
                                </div>
                            )}
                            <div className="card-body text-center">
                                <h5 className="card-title">{subject.name}</h5>
                                <h6 className="card-subtitle mb-2 text-muted">{subject.course}</h6>
                                <Link to={`/subject/${subject._id}`} className="btn btn-outline-primary mt-3">View Materials</Link>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default UserDashboard;
