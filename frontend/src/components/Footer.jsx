import React from 'react';

const Footer = () => {
    return (
        <footer className="footer bg-slate-900 text-white pt-5 pb-4 mt-auto" style={{ backgroundColor: '#0f172a' }}>
            <div className="container">
                <div className="row justify-content-between">
                    <div className="col-md-4 mb-4">
                        <h5 className="fw-bold mb-3 d-flex align-items-center gap-2">
                            <img src="/logo.png" alt="Logo" width="30" height="30" className="rounded-circle" />
                            Study Sphere
                        </h5>
                        <p className="small text-white-50 leading-relaxed">
                            Empowering students with quality resources for a brighter future. Join our community to access exclusive study materials.
                        </p>
                    </div>

                    <div className="col-md-4 mb-4">
                        <h6 className="text-uppercase fw-bold mb-3 text-primary">Connect With Us</h6>
                        <div className="d-flex gap-3">
                            <a href="#" className="btn btn-outline-light btn-sm rounded-circle d-flex align-items-center justify-content-center" style={{ width: '40px', height: '40px' }}><i className="bi bi-facebook"></i></a>
                            <a href="#" className="btn btn-outline-light btn-sm rounded-circle d-flex align-items-center justify-content-center" style={{ width: '40px', height: '40px' }}><i className="bi bi-twitter"></i></a>
                            <a href="#" className="btn btn-outline-light btn-sm rounded-circle d-flex align-items-center justify-content-center" style={{ width: '40px', height: '40px' }}><i className="bi bi-instagram"></i></a>
                            <a href="#" className="btn btn-outline-light btn-sm rounded-circle d-flex align-items-center justify-content-center" style={{ width: '40px', height: '40px' }}><i className="bi bi-linkedin"></i></a>
                        </div>
                    </div>
                </div>
                <hr className="border-secondary opacity-25 my-4" />
                <div className="text-center">
                    <p className="mb-0 small text-white-50">&copy; {new Date().getFullYear()} Study Sphere. All rights reserved.</p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
