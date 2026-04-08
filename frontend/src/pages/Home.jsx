import React from 'react';
import { Link } from 'react-router-dom';

const Home = () => {
    return (
        <div className="overflow-hidden">
            {/* Hero Section */}
            <header className="py-5 text-center position-relative" style={{ background: 'var(--gradient-dark)', color: 'white', paddingTop: '120px', paddingBottom: '100px', clipPath: 'polygon(0 0, 100% 0, 100% 90%, 0 100%)' }}>
                <div className="container position-relative" style={{ zIndex: 10 }}>
                    <div className="row justify-content-center">
                        <div className="col-lg-8 animate-fade-in">
                            <h1 className="display-3 fw-bold mb-4 text-gradient" style={{ background: 'linear-gradient(to right, #fff, #94a3b8)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
                                Unlock Your <span className="text-primary" style={{ WebkitTextFillColor: 'initial', color: 'var(--primary-color)' }}>Academic Potential</span>
                            </h1>
                            <p className="lead mb-5 text-white-50 mx-auto" style={{ maxWidth: '600px' }}>
                                Access a vast library of previous year papers, assignments, and study materials curated for your success. Join Study Sphere today.
                            </p>
                            <div className="d-flex justify-content-center gap-3">
                                <Link to="/register" className="btn btn-primary btn-lg px-5 py-3 shadow-lg hover-scale">Get Started</Link>
                                <a href="#about" className="btn btn-outline-light btn-lg px-5 py-3 hover-scale">Learn More</a>
                            </div>
                        </div>
                    </div>
                </div>
                {/* Abstract Shapes */}
                <div className="position-absolute top-0 start-0 w-100 h-100 overflow-hidden" style={{ zIndex: 0, opacity: 0.1 }}>
                    <div className="position-absolute rounded-circle bg-primary" style={{ width: '300px', height: '300px', top: '-10%', left: '-5%', filter: 'blur(80px)' }}></div>
                    <div className="position-absolute rounded-circle bg-info" style={{ width: '400px', height: '400px', bottom: '10%', right: '-10%', filter: 'blur(100px)' }}></div>
                </div>
            </header>

            {/* Features/Suggestions Section */}
            <section id="features" className="py-5 my-5">
                <div className="container">
                    <div className="text-center mb-5">
                        <h2 className="fw-bold mb-3 display-6">Why Choose <span className="text-primary">Study Sphere</span>?</h2>
                        <p className="text-muted">Discover the features that make us the best learning companion.</p>
                    </div>
                    <div className="row g-4">
                        <div className="col-md-4">
                            <div className="card h-100 border-0 shadow-sm hover-elevate p-4 text-center">
                                <div className="card-body">
                                    <div className="mb-4 d-inline-flex align-items-center justify-content-center bg-primary bg-opacity-10 text-primary rounded-circle" style={{ width: '80px', height: '80px' }}>
                                        <i className="bi bi-journal-bookmark list-check fs-1"></i>
                                    </div>
                                    <h5 className="card-title fw-bold mb-3">Comprehensive Materials</h5>
                                    <p className="card-text text-muted">A wide range of subjects and resources at your fingertips, organized for easy access.</p>
                                </div>
                            </div>
                        </div>
                        <div className="col-md-4">
                            <div className="card h-100 border-0 shadow-sm hover-elevate p-4 text-center">
                                <div className="card-body">
                                    <div className="mb-4 d-inline-flex align-items-center justify-content-center bg-info bg-opacity-10 text-info rounded-circle" style={{ width: '80px', height: '80px' }}>
                                        <i className="bi bi-clock-history fs-1"></i>
                                    </div>
                                    <h5 className="card-title fw-bold mb-3">Past Papers</h5>
                                    <p className="card-text text-muted">Practice with previously years' question papers to understand patterns and ace your exams.</p>
                                </div>
                            </div>
                        </div>
                        <div className="col-md-4">
                            <div className="card h-100 border-0 shadow-sm hover-elevate p-4 text-center">
                                <div className="card-body">
                                    <div className="mb-4 d-inline-flex align-items-center justify-content-center bg-success bg-opacity-10 text-success rounded-circle" style={{ width: '80px', height: '80px' }}>
                                        <i className="bi bi-people fs-1"></i>
                                    </div>
                                    <h5 className="card-title fw-bold mb-3">Community Driven</h5>
                                    <p className="card-text text-muted">Share and grow with a community of dedicated learners and educators.</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* About Us */}
            <section id="about" className="py-5 bg-white">
                <div className="container">
                    <div className="row align-items-center g-5">
                        <div className="col-lg-6 order-lg-2">
                            <div className="position-relative">
                                <div className="position-absolute top-0 start-0 translate-middle bg-primary rounded-circle" style={{ width: '100px', height: '100px', filter: 'blur(40px)', opacity: 0.5, zIndex: 0 }}></div>
                                <img src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?ixlib=rb-4.0.3&auto=format&fit=crop&w=1471&q=80" alt="Students studying" className="img-fluid rounded-4 shadow-lg position-relative z-10" />
                                <div className="position-absolute bottom-0 end-0 translate-middle bg-info rounded-circle" style={{ width: '150px', height: '150px', filter: 'blur(50px)', opacity: 0.5, zIndex: 0 }}></div>
                            </div>
                        </div>
                        <div className="col-lg-6 order-lg-1">
                            <span className="badge bg-primary bg-opacity-10 text-primary mb-3 px-3 py-2 rounded-pill">About Us</span>
                            <h2 className="fw-bold mb-4 display-6">More Than Just a Repository</h2>
                            <p className="lead text-secondary mb-4">Study Sphere is a learning ecosystem designed to foster growth and collaboration.</p>
                            <p className="text-muted mb-4 leading-relaxed">We believe that education should be accessible to everyone. Our platform aims to bridge the gap between students and the resources they need to excel. Whether you are looking for last-minute revision notes or deep-dive study materials, we have got you covered.</p>
                            <ul className="list-unstyled mb-0">
                                <li className="d-flex align-items-start mb-3">
                                    <i className="bi bi-check-circle-fill text-primary me-3 mt-1"></i>
                                    <span className="text-muted">Curated content by experts</span>
                                </li>
                                <li className="d-flex align-items-start mb-3">
                                    <i className="bi bi-check-circle-fill text-primary me-3 mt-1"></i>
                                    <span className="text-muted">Regular updates with latest syllabus</span>
                                </li>
                                <li className="d-flex align-items-start">
                                    <i className="bi bi-check-circle-fill text-primary me-3 mt-1"></i>
                                    <span className="text-muted">User-friendly interface for seamless navigation</span>
                                </li>
                            </ul>
                        </div>
                    </div>
                </div>
            </section>

            {/* Contact Us */}
            <section id="contact" className="py-5 my-5">
                <div className="container">
                    <div className="row justify-content-center">
                        <div className="col-lg-8">
                            <div className="card border-0 shadow-lg overflow-hidden">
                                <div className="row g-0">
                                    <div className="col-md-5 bg-primary text-white p-5 d-flex flex-column justify-content-between">
                                        <div>
                                            <h3 className="fw-bold mb-4">Get in Touch</h3>
                                            <p className="mb-4 text-white-50">Have questions or suggestions? We'd love to hear from you.</p>
                                        </div>
                                        <div>
                                            <div className="d-flex align-items-center mb-3">
                                                <i className="bi bi-envelope me-3 fs-5"></i>
                                                <span>support@studysphere.com</span>
                                            </div>
                                            <div className="d-flex align-items-center">
                                                <i className="bi bi-geo-alt me-3 fs-5"></i>
                                                <span>123 Study Lane, Knowledge City</span>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="col-md-7 bg-white p-5">
                                        <form>
                                            <div className="row mb-3">
                                                <div className="col">
                                                    <label className="form-label small text-muted">First Name</label>
                                                    <input type="text" className="form-control bg-light border-0 py-2" />
                                                </div>
                                                <div className="col">
                                                    <label className="form-label small text-muted">Last Name</label>
                                                    <input type="text" className="form-control bg-light border-0 py-2" />
                                                </div>
                                            </div>
                                            <div className="mb-3">
                                                <label className="form-label small text-muted">Email Address</label>
                                                <input type="email" className="form-control bg-light border-0 py-2" />
                                            </div>
                                            <div className="mb-4">
                                                <label className="form-label small text-muted">Message</label>
                                                <textarea className="form-control bg-light border-0" rows="4"></textarea>
                                            </div>
                                            <div className="d-grid">
                                                <button type="submit" className="btn btn-primary py-2 rounded-pill shadow-sm">Send Message</button>
                                            </div>
                                        </form>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Home;
