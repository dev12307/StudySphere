const router = require('express').Router();
const Subject = require('../models/Subject');
const Material = require('../models/Material');
const multer = require('multer');
const path = require('path');

const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, 'uploads/');
    },
    filename: (req, file, cb) => {
        cb(null, Date.now() + path.extname(file.originalname));
    }
});
const upload = multer({ storage: storage });

// create subject
router.post('/', upload.fields([{ name: 'thumbnail', maxCount: 1 }, { name: 'banner', maxCount: 1 }]), async (req, res) => {
    const subjectData = req.body;
    if (req.files) {
        if (req.files.thumbnail && req.files.thumbnail.length > 0) {
            subjectData.thumbnail = `http://localhost:${process.env.PORT || 5001}/uploads/${req.files.thumbnail[0].filename}`;
        }
        if (req.files.banner && req.files.banner.length > 0) {
            subjectData.banner = `http://localhost:${process.env.PORT || 5001}/uploads/${req.files.banner[0].filename}`;
        }
    }
    const newSubject = new Subject(subjectData);
    try {
        const savedSubject = await newSubject.save();
        res.status(200).json(savedSubject);
    } catch (err) {
        res.status(500).json(err);
    }
});

// get all subjects
router.get('/', async (req, res) => {
    try {
        const subjects = await Subject.find();
        res.status(200).json(subjects);
    } catch (err) {
        res.status(500).json(err);
    }
});

// get single subject
router.get('/:id', async (req, res) => {
    try {
        const subject = await Subject.findById(req.params.id);
        if (!subject) return res.status(404).json("Subject not found");
        res.status(200).json(subject);
    } catch (err) {
        res.status(500).json(err);
    }
});

// update subject
router.put('/:id', upload.fields([{ name: 'thumbnail', maxCount: 1 }, { name: 'banner', maxCount: 1 }]), async (req, res) => {
    try {
        const subjectData = req.body;
        if (req.files) {
            if (req.files.thumbnail && req.files.thumbnail.length > 0) {
                subjectData.thumbnail = `http://localhost:${process.env.PORT || 5001}/uploads/${req.files.thumbnail[0].filename}`;
            }
            if (req.files.banner && req.files.banner.length > 0) {
                subjectData.banner = `http://localhost:${process.env.PORT || 5001}/uploads/${req.files.banner[0].filename}`;
            }
        }
        const updatedSubject = await Subject.findByIdAndUpdate(
            req.params.id,
            { $set: subjectData },
            { new: true }
        );
        res.status(200).json(updatedSubject);
    } catch (err) {
        res.status(500).json(err);
    }
});

// delete subject
router.delete('/:id', async (req, res) => {
    try {
        await Subject.findByIdAndDelete(req.params.id);
        await Material.deleteMany({ subjectId: req.params.id });
        res.status(200).json("Subject has been deleted...");
    } catch (err) {
        res.status(500).json(err);
    }
});

module.exports = router;
