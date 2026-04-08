import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import axios from 'axios';

const SubjectDetails = () => {
    const { id } = useParams();
    const [materials, setMaterials] = useState([]);
    const [subject, setSubject] = useState(null);
    const [selectedDocument, setSelectedDocument] = useState(null);

    useEffect(() => {
        const fetchData = async () => {
            try {
                // Ideally backend should support fetching subject by ID too
                // For now, getting all materials for this subject
                const materialsRes = await axios.get(`http://localhost:5001/api/materials/${id}`);
                setMaterials(materialsRes.data);

                const subjectRes = await axios.get(`http://localhost:5001/api/subjects/${id}`);
                setSubject(subjectRes.data);
            } catch (err) {
                console.error(err);
            }
        };
        fetchData();
    }, [id]);

    return (
        <div className="container mt-5">
            {subject && subject.banner && (
                <div className="row mb-4">
                    <div className="col-12">
                        <img src={subject.banner} alt={`${subject.name} Banner`} className="img-fluid rounded w-100 object-fit-cover shadow-sm" style={{ height: '300px' }} />
                    </div>
                </div>
            )}
            <h2 className="text-center mb-4">{subject ? `${subject.name} - Study Materials` : 'Study Materials'}</h2>

            <div className="row">
                <div className="col-md-12">
                    {materials.length === 0 ? (
                        <p className="text-center">No materials found for this subject.</p>
                    ) : (
                        <div className="list-group">
                            {materials.map(material => (
                                <button 
                                    key={material._id} 
                                    className="list-group-item list-group-item-action text-start"
                                    onClick={() => {
                                        if (material.fileUrl) {
                                            setSelectedDocument(material);
                                        } else {
                                            window.open(material.link, '_blank');
                                        }
                                    }}
                                >
                                    <div className="d-flex w-100 justify-content-between">
                                        <h5 className="mb-1">{material.title}</h5>
                                        <small className="text-muted text-uppercase">{material.type}</small>
                                    </div>
                                    <p className="mb-1 text-primary">
                                        {material.fileUrl ? "View Document in Browser" : "Open Link"}
                                    </p>
                                </button>
                            ))}
                        </div>
                    )}
                </div>
            </div>

            {/* Document Viewer Section */}
            {selectedDocument && (
                <div className="row mt-5">
                    <div className="col-12">
                        <div className="card shadow-lg">
                            <div className="card-header bg-dark text-white d-flex justify-content-between align-items-center">
                                <h5 className="mb-0">{selectedDocument.title}</h5>
                                <button className="btn btn-sm btn-outline-light" onClick={() => setSelectedDocument(null)}>
                                    <i className="bi bi-x-lg"></i> Close Viewer
                                </button>
                            </div>
                            <div className="card-body p-0" style={{ height: '80vh' }}>
                                <iframe 
                                    src={selectedDocument.fileUrl} 
                                    width="100%" 
                                    height="100%" 
                                    style={{ border: 'none' }}
                                    title={selectedDocument.title}
                                >
                                    This browser does not support PDFs. Please download the PDF to view it.
                                </iframe>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default SubjectDetails;
