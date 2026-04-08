const router = require('express').Router();
const Material = require('../models/Material');
const multer = require('multer');
const path = require('path');

// Multer Config
const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, 'uploads/');
    },
    filename: (req, file, cb) => {
        cb(null, Date.now() + path.extname(file.originalname));
    }
});
const upload = multer({ storage: storage });

// add material (supports file upload)
router.post('/', upload.single('file'), async (req, res) => {
    try {
        const materialData = req.body;
        
        // If a file was uploaded, generate the file URL
        if (req.file) {
            materialData.fileUrl = `http://localhost:${process.env.PORT || 5001}/uploads/${req.file.filename}`;
        }

        const newMaterial = new Material(materialData);
        const savedMaterial = await newMaterial.save();
        res.status(200).json(savedMaterial);
    } catch (err) {
        res.status(500).json(err);
    }
});

// get materials by subject
router.get('/:subjectId', async (req, res) => {
    try {
        const materials = await Material.find({ subjectId: req.params.subjectId });
        res.status(200).json(materials);
    } catch (err) {
        res.status(500).json(err);
    }
});
// update material (supports optional file replacement)
router.put('/:id', upload.single('file'), async (req, res) => {
    try {
        const materialData = req.body;
        
        // If a new file is uploaded, generate the new file URL
        if (req.file) {
            materialData.fileUrl = `http://localhost:${process.env.PORT || 5001}/uploads/${req.file.filename}`;
        }

        const updatedMaterial = await Material.findByIdAndUpdate(
            req.params.id,
            { $set: materialData },
            { new: true }
        );
        res.status(200).json(updatedMaterial);
    } catch (err) {
        res.status(500).json(err);
    }
});

// delete material
router.delete('/:id', async (req, res) => {
    try {
        await Material.findByIdAndDelete(req.params.id);
        res.status(200).json("Material has been deleted...");
    } catch (err) {
        res.status(500).json(err);
    }
});

module.exports = router;
