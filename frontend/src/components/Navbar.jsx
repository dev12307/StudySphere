import React, { useContext, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';

const Navbar = () => {
    const { user, dispatch } = useContext(AuthContext);
    const navigate = useNavigate();
    const [isNavCollapsed, setIsNavCollapsed] = useState(true);
    const [isProfileOpen, setIsProfileOpen] = useState(false);

    const handleNavCollapse = () => setIsNavCollapsed(!isNavCollapsed);

    const handleLogout = () => {
        dispatch({ type: "LOGOUT" });
        navigate('/login');
    };

    return (
        <nav className="navbar navbar-expand-lg fixed-top glass-morphism-dark sticky-top">
            <div className="container">
                <Link className="navbar-brand d-flex align-items-center" to="/">
                    <img src="/logo.png" alt="Study Sphere Logo" width="45" height="45" className="d-inline-block align-text-top rounded-circle shadow-sm" />
                    <span className="fw-bold ms-3 fs-4 text-white tracking-wide">Study Sphere</span>
                </Link>
                <button
                    className="navbar-toggler border-0 shadow-none"
                    type="button"
                    aria-controls="navbarNav"
                    aria-expanded={!isNavCollapsed}
                    aria-label="Toggle navigation"
                    onClick={handleNavCollapse}
                >
                    <span className="navbar-toggler-icon" style={{ filter: 'invert(1)' }}></span>
                </button>
                <div className={`${isNavCollapsed ? 'collapse' : ''} navbar-collapse justify-content-end`} id="navbarNav">
                    <ul className="navbar-nav align-items-center gap-3 mt-3 mt-lg-0">
                        <li className="nav-item">
                            <Link className="nav-link text-light text-opacity-75 hover:text-white transition-all fw-medium" to="/">Home</Link>
                        </li>
                        {!user ? (
                            <>
                                <li className="nav-item">
                                    <Link className="nav-link text-light text-opacity-75 hover:text-white transition-all fw-medium" to="/login">Login</Link>
                                </li>
                                <li className="nav-item">
                                    <Link className="btn btn-primary px-4 py-2 rounded-pill text-white fw-semibold shadow-md hover:shadow-lg transition-all" to="/register">Register</Link>
                                </li>
                            </>
                        ) : (
                            <li className="nav-item dropdown position-relative">
                                <button 
                                    className="nav-link d-flex align-items-center gap-2 text-light text-opacity-75 hover:text-white transition-all fw-medium border-0 bg-transparent" 
                                    onClick={() => setIsProfileOpen(!isProfileOpen)}
                                >
                                    <div className="rounded-circle bg-primary text-white d-flex align-items-center justify-content-center fw-bold shadow-sm" style={{ width: '38px', height: '38px', fontSize: '1.2rem'}}>
                                        {user.name ? user.name.charAt(0).toUpperCase() : 'U'}
                                    </div>
                                </button>
                                {isProfileOpen && (
                                    <div className="dropdown-menu dropdown-menu-end shadow-lg border-0 show position-absolute glass-morphism" style={{ right: 0, top: '100%', minWidth: '200px', borderRadius: '12px', zIndex: 1050 }}>
                                        <div className="px-3 py-2 border-bottom mb-2">
                                            <span className="d-block fw-bold text-dark">{user.name || 'User'}</span>
                                            {user.email && <span className="d-block text-muted small">{user.email}</span>}
                                        </div>
                                        {user.role === 'admin' ? (
                                            <Link className="dropdown-item py-2 fw-medium transition-all" to="/admin" onClick={() => setIsProfileOpen(false)}>Admin Dashboard</Link>
                                        ) : (
                                            <Link className="dropdown-item py-2 fw-medium transition-all" to="/dashboard" onClick={() => setIsProfileOpen(false)}>Dashboard</Link>
                                        )}
                                        <div className="dropdown-divider"></div>
                                        <button className="dropdown-item py-2 text-danger fw-medium transition-all" onClick={handleLogout}>Logout</button>
                                    </div>
                                )}
                            </li>
                        )}
                    </ul>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
