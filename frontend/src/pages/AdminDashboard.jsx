import React, { useState, useEffect } from 'react';
import axios from 'axios';

const AdminDashboard = () => {
    const [subjects, setSubjects] = useState([]);
    const [isNewSubject, setIsNewSubject] = useState(false);
    const [newSubject, setNewSubject] = useState({ name: "", course: "Information technology", thumbnail: null, banner: null, thumbnailSize: 180 });
    const [newMaterial, setNewMaterial] = useState({
        title: "", type: "paper", link: "", subjectId: "", file: null
    });
    const [selectedSubjectMaterials, setSelectedSubjectMaterials] = useState([]);
    const [viewingSubjectPath, setViewingSubjectPath] = useState(null);
    const [editingMaterial, setEditingMaterial] = useState(null);
    const [editForm, setEditForm] = useState({ title: "", type: "paper", link: "", file: null });

    const [editingSubject, setEditingSubject] = useState(null);
    const [editSubjectForm, setEditSubjectForm] = useState({ name: "", course: "Information technology", thumbnail: null, banner: null, thumbnailSize: 180 });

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

    const handleSubjectChange = (e) => {
        if (e.target.name === 'thumbnail' || e.target.name === 'banner') {
            setNewSubject({ ...newSubject, [e.target.name]: e.target.files[0] });
        } else {
            setNewSubject({ ...newSubject, [e.target.name]: e.target.value });
        }
    };

    const handleMaterialChange = (e) => {
        if (e.target.name === 'file') {
            setNewMaterial({ ...newMaterial, file: e.target.files[0] });
        } else {
            setNewMaterial({ ...newMaterial, [e.target.name]: e.target.value });
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            let currentSubjectId = newMaterial.subjectId;

            // 1. Create Subject if requested
            if (isNewSubject) {
                if (!newSubject.name) return alert("Subject Name required");
                
                const subjectFormData = new FormData();
                subjectFormData.append("name", newSubject.name);
                subjectFormData.append("course", newSubject.course);
                if (newSubject.thumbnail) {
                    subjectFormData.append("thumbnail", newSubject.thumbnail);
                }
                if (newSubject.banner) {
                    subjectFormData.append("banner", newSubject.banner);
                }
                if (newSubject.thumbnailSize) {
                    subjectFormData.append("thumbnailSize", newSubject.thumbnailSize);
                }

                const res = await axios.post("http://localhost:5001/api/subjects", subjectFormData, {
                    headers: { 'Content-Type': 'multipart/form-data' }
                });
                setSubjects([...subjects, res.data]);
                currentSubjectId = res.data._id;
            }

            // 2. Create Material if title is provided
            if (newMaterial.title) {
                if (!currentSubjectId) return alert("Please select or create a subject.");
                
                const formData = new FormData();
                formData.append('title', newMaterial.title);
                formData.append('type', newMaterial.type);
                formData.append('subjectId', currentSubjectId);
                
                if (newMaterial.link) formData.append('link', newMaterial.link);
                if (newMaterial.file) formData.append('file', newMaterial.file);

                await axios.post("http://localhost:5001/api/materials", formData, {
                    headers: { 'Content-Type': 'multipart/form-data' }
                });
                alert(isNewSubject ? "Subject and Material Added!" : "Material Added!");
            } else if (isNewSubject) {
                alert("Subject Added (No material attached)!");
            }

            // 3. Reset form
            setIsNewSubject(false);
            setNewSubject({ name: "", course: "Information technology", thumbnail: null, banner: null, thumbnailSize: 180 });
            const thumbInput = document.getElementById("subjectThumbnail");
            if (thumbInput) thumbInput.value = "";
            const bannerInput = document.getElementById("subjectBanner");
            if (bannerInput) bannerInput.value = "";
            setNewMaterial({ title: "", type: "paper", link: "", subjectId: "", file: null });
            const fileInput = document.getElementById("materialFile");
            if (fileInput) fileInput.value = "";
        } catch (err) {
            console.error(err);
            alert("An error occurred. Check console for details.");
        }
    };
    
    const handleDeleteMaterial = async (id) => {
        if (!window.confirm("Are you sure you want to delete this material?")) return;
        try {
            await axios.delete(`http://localhost:5001/api/materials/${id}`);
            setSelectedSubjectMaterials(selectedSubjectMaterials.filter(m => m._id !== id));
        } catch (err) {
            console.error(err);
            alert("Error deleting material");
        }
    };

    const handleDeleteSubject = async (id) => {
        if (!window.confirm("Are you sure you want to delete this subject? All associated materials will also be deleted.")) return;
        try {
            await axios.delete(`http://localhost:5001/api/subjects/${id}`);
            setSubjects(subjects.filter(s => s._id !== id));
            setSelectedSubjectMaterials([]);
            setViewingSubjectPath(null);
        } catch (err) {
            console.error(err);
            alert("Error deleting subject");
        }
    };

    const handleEditSubjectClick = (sub) => {
        setEditingSubject(sub._id);
        setEditSubjectForm({ name: sub.name, course: sub.course, thumbnail: null, banner: null, thumbnailSize: sub.thumbnailSize || 180 });
    };

    const handleUpdateSubject = async (e, id) => {
        e.preventDefault();
        const formData = new FormData();
        if (editSubjectForm.name) formData.append('name', editSubjectForm.name);
        if (editSubjectForm.course) formData.append('course', editSubjectForm.course);
        if (editSubjectForm.thumbnail) formData.append('thumbnail', editSubjectForm.thumbnail);
        if (editSubjectForm.banner) formData.append('banner', editSubjectForm.banner);
        if (editSubjectForm.thumbnailSize) formData.append('thumbnailSize', editSubjectForm.thumbnailSize);

        try {
            const res = await axios.put(`http://localhost:5001/api/subjects/${id}`, formData, {
                headers: { 'Content-Type': 'multipart/form-data' }
            });
            setSubjects(subjects.map(s => s._id === id ? res.data : s));
            setEditingSubject(null);
        } catch (err) {
            console.error(err);
            alert("Error updating subject");
        }
    };

    const handleEditClick = (mat) => {
        setEditingMaterial(mat._id);
        setEditForm({ title: mat.title, type: mat.type, link: mat.link || "", file: null });
    };

    const handleUpdateMaterial = async (e, id) => {
        e.preventDefault();
        const formData = new FormData();
        if (editForm.title) formData.append('title', editForm.title);
        if (editForm.type) formData.append('type', editForm.type);
        if (editForm.link) formData.append('link', editForm.link);
        if (editForm.file) formData.append('file', editForm.file);

        try {
            const res = await axios.put(`http://localhost:5001/api/materials/${id}`, formData, {
                headers: { 'Content-Type': 'multipart/form-data' }
            });
            setSelectedSubjectMaterials(selectedSubjectMaterials.map(m => m._id === id ? res.data : m));
            setEditingMaterial(null);
        } catch (err) {
            console.error(err);
            alert("Error updating material");
        }
    };

    const viewMaterials = async (subjectId, subjectName) => {
        try {
            const res = await axios.get(`http://localhost:5001/api/materials/${subjectId}`);
            setSelectedSubjectMaterials(res.data);
            setViewingSubjectPath(subjectName);
        } catch (err) {
            console.error(err);
        }
    };

    return (
        <div className="container mt-5">
            <h2 className="text-center mb-4">Admin Dashboard</h2>

            <div className="row justify-content-center">
                <div className="col-md-8 mb-4">
                    <div className="card shadow-sm border-0 rounded-4 overflow-hidden">
                        <div className="card-header bg-primary text-white fw-bold py-3 text-center">Add Content to Study Sphere</div>
                        <div className="card-body p-4 bg-light">
                            <form onSubmit={handleSubmit}>
                                {/* Subject Section */}
                                <div className="mb-4 bg-white p-3 border rounded shadow-sm">
                                    <h5 className="mb-3 text-primary border-bottom pb-2">1. Subject Details</h5>
                                    
                                    <div className="form-check form-switch mb-3">
                                        <input className="form-check-input" type="checkbox" id="newSubjectToggle" checked={isNewSubject} onChange={() => setIsNewSubject(!isNewSubject)} />
                                        <label className="form-check-label fw-medium" htmlFor="newSubjectToggle">Create New Subject</label>
                                    </div>

                                    {!isNewSubject ? (
                                        <div className="mb-3">
                                            <label className="form-label text-muted">Select Existing Subject</label>
                                            <select className="form-select" name="subjectId" value={newMaterial.subjectId} onChange={handleMaterialChange} required={!isNewSubject && newMaterial.title !== ""}>
                                                <option value="">Choose...</option>
                                                {subjects.map(sub => (
                                                    <option key={sub._id} value={sub._id}>{sub.name} ({sub.course})</option>
                                                ))}
                                            </select>
                                        </div>
                                    ) : (
                                        <div className="row">
                                            <div className="col-md-6 mb-3">
                                                <label className="form-label text-muted">New Subject Name <span className="text-danger">*</span></label>
                                                <input type="text" className="form-control" name="name" value={newSubject.name} onChange={handleSubjectChange} required={isNewSubject} />
                                            </div>
                                            <div className="col-md-6 mb-3">
                                                <label className="form-label text-muted">Course <span className="text-danger">*</span></label>
                                                <select className="form-select" name="course" value={newSubject.course} onChange={handleSubjectChange} required={isNewSubject}>
                                                    <option value="Information technology">Information technology</option>
                                                    <option value="Mechanical">Mechanical</option>
                                                    <option value="Electrical">Electrical</option>
                                                    <option value="Chemical">Chemical</option>
                                                </select>
                                            </div>
                                            <div className="col-md-6 mb-3">
                                                <label className="form-label text-muted">Thumbnail Image (Optional)</label>
                                                <input type="file" className="form-control" name="thumbnail" id="subjectThumbnail" accept="image/*" onChange={handleSubjectChange} />
                                            </div>
                                            <div className="col-md-6 mb-3">
                                                <label className="form-label text-muted">Thumbnail Height (px)</label>
                                                <input type="number" className="form-control" name="thumbnailSize" value={newSubject.thumbnailSize} onChange={handleSubjectChange} min="50" max="1000" />
                                            </div>

                                        </div>
                                    )}
                                </div>

                                {/* Material Section */}
                                <div className="mb-4 bg-white p-3 border rounded shadow-sm">
                                    <h5 className="mb-3 text-success border-bottom pb-2">2. Material Details <span className="text-muted fs-6 fw-normal">(Optional)</span></h5>
                                    <div className="row">
                                        <div className="col-md-6 mb-3">
                                            <label className="form-label text-muted">Material Title</label>
                                            <input type="text" className="form-control" name="title" value={newMaterial.title} onChange={handleMaterialChange} placeholder="Leave blank to only add subject" />
                                        </div>
                                        <div className="col-md-6 mb-3">
                                            <label className="form-label text-muted">Type</label>
                                            <select className="form-select" name="type" value={newMaterial.type} onChange={handleMaterialChange}>
                                                <option value="paper">Previous Year Paper</option>
                                                <option value="assignment">Assignment</option>
                                                <option value="imp">IMP Question</option>
                                                <option value="link">Chapter Link</option>
                                                <option value="syllabus">Syllabus</option>
                                            </select>
                                        </div>
                                    </div>
                                    <div className="row">
                                        <div className="col-md-6 mb-3">
                                            <label className="form-label text-muted">Upload File</label>
                                            <input type="file" className="form-control" name="file" id="materialFile" onChange={handleMaterialChange} />
                                        </div>
                                        <div className="col-md-6 mb-3">
                                            <label className="form-label text-muted">Or Link/URL</label>
                                            <input type="text" className="form-control" name="link" value={newMaterial.link} onChange={handleMaterialChange} placeholder="Optional if file uploaded" />
                                        </div>
                                    </div>
                                </div>

                                <button type="submit" className="btn btn-primary w-100 py-2 fw-bold shadow-sm hover-shadow-lg transition-all">Submit</button>
                            </form>
                        </div>
                    </div>
                </div>
            </div>

            {/* List of Subjects */}
            <div className="mt-5">
                <h3>Existing Subjects</h3>
                <div className="row">
                    <div className="col-md-6">
                        <ul className="list-group mb-4">
                            {subjects.map(sub => (
                                <li key={sub._id} className="list-group-item">
                                    {editingSubject === sub._id ? (
                                        <form onSubmit={(e) => handleUpdateSubject(e, sub._id)} className="p-2 border rounded bg-light w-100">
                                            <div className="mb-2">
                                                <input type="text" className="form-control form-control-sm" value={editSubjectForm.name} onChange={(e) => setEditSubjectForm({...editSubjectForm, name: e.target.value})} required placeholder="Subject Name" />
                                            </div>
                                            <div className="mb-2">
                                                <select className="form-select form-select-sm" value={editSubjectForm.course} onChange={(e) => setEditSubjectForm({...editSubjectForm, course: e.target.value})}>
                                                    <option value="Information technology">Information technology</option>
                                                    <option value="Mechanical">Mechanical</option>
                                                    <option value="Electrical">Electrical</option>
                                                    <option value="Chemical">Chemical</option>
                                                </select>
                                            </div>
                                            <div className="mb-2">
                                                <input type="number" className="form-control form-control-sm" value={editSubjectForm.thumbnailSize} onChange={(e) => setEditSubjectForm({...editSubjectForm, thumbnailSize: e.target.value})} min="50" max="1000" placeholder="Thumbnail Height (px)" title="Thumbnail Height (px)" />
                                            </div>
                                            <div className="mb-2">
                                                <small className="d-block text-muted mb-1">Replace Thumbnail (Optional)</small>
                                                <input type="file" className="form-control form-control-sm" accept="image/*" onChange={(e) => setEditSubjectForm({...editSubjectForm, thumbnail: e.target.files[0]})} />
                                            </div>

                                            <div className="d-flex gap-2 mt-2">
                                                <button type="submit" className="btn btn-sm btn-success">Save</button>
                                                <button type="button" className="btn btn-sm btn-secondary" onClick={() => setEditingSubject(null)}>Cancel</button>
                                            </div>
                                        </form>
                                    ) : (
                                        <div className="d-flex justify-content-between align-items-center w-100">
                                            <div>
                                                {sub.name} <span className="badge bg-secondary ms-2">{sub.course}</span>
                                            </div>
                                            <div className="d-flex gap-2 align-items-center">
                                                <button className="btn btn-sm btn-outline-info" onClick={() => viewMaterials(sub._id, sub.name)}>
                                                    Materials
                                                </button>
                                                <button className="btn btn-sm btn-outline-secondary" onClick={() => handleEditSubjectClick(sub)}>Edit</button>
                                                <button className="btn btn-sm btn-outline-danger" onClick={() => handleDeleteSubject(sub._id)}>Delete</button>
                                            </div>
                                        </div>
                                    )}
                                </li>
                            ))}
                        </ul>
                    </div>
                    
                    <div className="col-md-6">
                        {viewingSubjectPath && (
                            <div className="card shadow-sm border-info">
                                <div className="card-header bg-info text-dark fw-bold">
                                    Materials in {viewingSubjectPath}
                                </div>
                                <ul className="list-group list-group-flush">
                                    {selectedSubjectMaterials.length === 0 ? (
                                        <li className="list-group-item text-muted">No materials added yet.</li>
                                    ) : (
                                        selectedSubjectMaterials.map(mat => (
                                            <li key={mat._id} className="list-group-item">
                                                {editingMaterial === mat._id ? (
                                                    <form onSubmit={(e) => handleUpdateMaterial(e, mat._id)} className="p-2 border rounded bg-light">
                                                        <div className="mb-2">
                                                            <input type="text" className="form-control form-control-sm" value={editForm.title} onChange={(e) => setEditForm({...editForm, title: e.target.value})} required placeholder="Title" />
                                                        </div>
                                                        <div className="mb-2">
                                                            <select className="form-select form-select-sm" value={editForm.type} onChange={(e) => setEditForm({...editForm, type: e.target.value})}>
                                                                <option value="paper">Previous Year Paper</option>
                                                                <option value="assignment">Assignment</option>
                                                                <option value="imp">IMP Question</option>
                                                                <option value="link">Chapter Link</option>
                                                                <option value="syllabus">Syllabus</option>
                                                            </select>
                                                        </div>
                                                        <div className="mb-2">
                                                            <input type="text" className="form-control form-control-sm" value={editForm.link} onChange={(e) => setEditForm({...editForm, link: e.target.value})} placeholder="Link (Optional)" />
                                                        </div>
                                                        <div className="mb-2">
                                                            <small className="d-block text-muted mb-1">Replace File (Optional)</small>
                                                            <input type="file" className="form-control form-control-sm" onChange={(e) => setEditForm({...editForm, file: e.target.files[0]})} />
                                                        </div>
                                                        <div className="d-flex gap-2 mt-2">
                                                            <button type="submit" className="btn btn-sm btn-success">Save</button>
                                                            <button type="button" className="btn btn-sm btn-secondary" onClick={() => setEditingMaterial(null)}>Cancel</button>
                                                        </div>
                                                    </form>
                                                ) : (
                                                    <div className="d-flex justify-content-between align-items-center">
                                                        <div>
                                                            <span className="fw-medium text-dark">{mat.title}</span> <br/>
                                                            <small className="text-muted text-uppercase" style={{fontSize: '0.75rem'}}>{mat.type}</small>
                                                        </div>
                                                        <div className="d-flex gap-2 align-items-center">
                                                            <a href={mat.fileUrl || mat.link} target="_blank" rel="noopener noreferrer" className="btn btn-sm btn-outline-primary">
                                                                {mat.fileUrl ? "View" : "Link"}
                                                            </a>
                                                            <button className="btn btn-sm btn-outline-secondary" onClick={() => handleEditClick(mat)}>Edit</button>
                                                            <button className="btn btn-sm btn-outline-danger" onClick={() => handleDeleteMaterial(mat._id)}>Delete</button>
                                                        </div>
                                                    </div>
                                                )}
                                            </li>
                                        ))
                                    )}
                                </ul>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AdminDashboard;
