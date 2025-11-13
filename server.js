const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const dotenv = require('dotenv');
const path = require('path');
const multer = require('multer');
const bodyParser = require('body-parser');

// Load environment variables
dotenv.config();

// Initialize Express app
const app = express();

// Middleware
app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname)));

// Configure Multer for file uploads
const storage = multer.diskStorage({
    destination: function (req, file, cb) {
        cb(null, 'uploads/');
    },
    filename: function (req, file, cb) {
        const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
        cb(null, file.fieldname + '-' + uniqueSuffix + path.extname(file.originalname));
    }
});

const upload = multer({
    storage: storage,
    limits: { fileSize: 5 * 1024 * 1024 }, // 5MB limit
    fileFilter: function (req, file, cb) {
        const filetypes = /pdf|doc|docx/;
        const extname = filetypes.test(path.extname(file.originalname).toLowerCase());
        const mimetype = filetypes.test(file.mimetype) || 
                        file.mimetype === 'application/msword' || 
                        file.mimetype === 'application/vnd.openxmlformats-officedocument.wordprocessingml.document';
        
        if (mimetype && extname) {
            return cb(null, true);
        } else {
            cb(new Error('Only PDF, DOC, and DOCX files are allowed!'));
        }
    }
});

// Create uploads directory if it doesn't exist
const fs = require('fs');
const uploadsDir = './uploads';
if (!fs.existsSync(uploadsDir)) {
    fs.mkdirSync(uploadsDir);
}

// MongoDB Connection
const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/student_applications';

mongoose.connect(MONGODB_URI)
.then(() => {
    console.log('✅ Connected to MongoDB successfully');
})
.catch((err) => {
    console.error('❌ MongoDB connection error:', err);
    process.exit(1);
});

// Import Application Model
const Application = require('./models/Application');

// Routes

// Health check endpoint
app.get('/api/health', (req, res) => {
    res.json({ 
        status: 'success', 
        message: 'Server is running',
        timestamp: new Date()
    });
});

// Serve uploaded resume files
app.get('/api/resume/:filename', (req, res) => {
    try {
        const filename = req.params.filename;
        const filePath = path.join(__dirname, 'uploads', filename);
        
        // Check if file exists
        if (!fs.existsSync(filePath)) {
            return res.status(404).json({
                status: 'error',
                message: 'File not found'
            });
        }
        
        // Send file
        res.sendFile(filePath);
    } catch (error) {
        console.error('Error serving resume:', error);
        res.status(500).json({
            status: 'error',
            message: 'Failed to retrieve file',
            error: error.message
        });
    }
});

// Get all applications (for admin purposes)
app.get('/api/applications', async (req, res) => {
    try {
        const applications = await Application.find().sort({ createdAt: -1 });
        res.json({
            status: 'success',
            count: applications.length,
            data: applications
        });
    } catch (error) {
        console.error('Error fetching applications:', error);
        res.status(500).json({
            status: 'error',
            message: 'Failed to fetch applications',
            error: error.message
        });
    }
});

// Get single application by ID
app.get('/api/applications/:id', async (req, res) => {
    try {
        const application = await Application.findById(req.params.id);
        
        if (!application) {
            return res.status(404).json({
                status: 'error',
                message: 'Application not found'
            });
        }
        
        res.json({
            status: 'success',
            data: application
        });
    } catch (error) {
        console.error('Error fetching application:', error);
        res.status(500).json({
            status: 'error',
            message: 'Failed to fetch application',
            error: error.message
        });
    }
});

// Submit new application
app.post('/api/applications', upload.single('resume'), async (req, res) => {
    try {
        // Extract form data
        const {
            firstName,
            lastName,
            email,
            phone,
            cnic,
            dateOfBirth,
            nationality,
            numberOfSiblings,
            currentAddress,
            city,
            country,
            languages,
            traveledAbroad,
            europeanCountriesVisited,
            otherCountriesVisited,
            emergencyContactName,
            emergencyContactPhone,
            studentId,
            currentSemester,
            departmentFaculty,
            expectedGraduation,
            currentCgpa,
            fatherName,
            fatherProfession,
            motherName,
            motherProfession,
            numberOfSiblingsDetailed,
            matricMarks,
            matricBoard,
            fscMarks,
            fscBoard,
            bscCgpa,
            bscGradingSystem,
            university,
            major,
            graduationYear,
            program,
            coverLetter,
            terms
        } = req.body;

        // Validate required fields
        if (!firstName || !lastName || !email || !phone || !cnic || 
            !dateOfBirth || !nationality || !currentAddress || !city || 
            !country || !languages || !traveledAbroad || !emergencyContactName || 
            !emergencyContactPhone || !fatherName || !fatherProfession || 
            !motherName || !motherProfession || !matricMarks || !matricBoard ||
            !fscMarks || !fscBoard || !bscCgpa || !bscGradingSystem ||
            !university || !major || !graduationYear || !program ||
            numberOfSiblingsDetailed === undefined || numberOfSiblingsDetailed === null) {
            return res.status(400).json({
                status: 'error',
                message: 'Please fill in all required fields'
            });
        }

        // Validate CNIC format
        const cnicPattern = /^\d{5}-\d{7}-\d{1}$/;
        if (!cnicPattern.test(cnic)) {
            return res.status(400).json({
                status: 'error',
                message: 'Invalid CNIC format. Use: XXXXX-XXXXXXX-X'
            });
        }

        // Validate number of siblings (maximum 3)
        const numSiblingsCount = parseInt(numberOfSiblings) || 0;
        if (numSiblingsCount > 3) {
            return res.status(400).json({
                status: 'error',
                message: 'Maximum number of siblings allowed is 3'
            });
        }

        // Validate email format
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            return res.status(400).json({
                status: 'error',
                message: 'Please provide a valid email address'
            });
        }

        // Parse detailed siblings information
        const siblingsDetailedInfo = [];
        const numSiblingsDetailed = parseInt(numberOfSiblingsDetailed) || 0;
        
        for (let i = 1; i <= numSiblingsDetailed; i++) {
            const siblingName = req.body[`sibling${i}Name`];
            const siblingAge = req.body[`sibling${i}Age`];
            const siblingProfession = req.body[`sibling${i}Profession`];
            const siblingCompanyName = req.body[`sibling${i}CompanyName`];
            const siblingWorkingAbroad = req.body[`sibling${i}WorkingAbroad`];
            const siblingWorkCountry = req.body[`sibling${i}WorkCountry`];
            const siblingEuropeanCountry = req.body[`sibling${i}EuropeanCountry`];
            
            if (!siblingName || !siblingProfession || !siblingCompanyName || 
                !siblingWorkingAbroad || !siblingWorkCountry) {
                return res.status(400).json({
                    status: 'error',
                    message: `Please provide complete information for Sibling ${i}`
                });
            }
            
            siblingsDetailedInfo.push({
                name: siblingName,
                age: siblingAge ? parseInt(siblingAge) : null,
                profession: siblingProfession,
                companyName: siblingCompanyName,
                workingAbroad: siblingWorkingAbroad,
                workCountry: siblingWorkCountry,
                europeanCountry: siblingEuropeanCountry || null
            });
        }

        // Parse European countries (comes as array from multi-select)
        let europeanCountries = [];
        if (europeanCountriesVisited) {
            europeanCountries = Array.isArray(europeanCountriesVisited) 
                ? europeanCountriesVisited 
                : [europeanCountriesVisited];
        }

        // Validate academic marks
        if (matricMarks < 0 || matricMarks > 100) {
            return res.status(400).json({
                status: 'error',
                message: 'Matric marks must be between 0 and 100'
            });
        }

        if (fscMarks < 0 || fscMarks > 100) {
            return res.status(400).json({
                status: 'error',
                message: 'FSC marks must be between 0 and 100'
            });
        }

        if (bscCgpa < 0 || bscCgpa > 5) {
            return res.status(400).json({
                status: 'error',
                message: 'BSc CGPA must be between 0 and 5'
            });
        }

        // Check if terms are accepted
        if (terms !== 'on' && terms !== 'true') {
            return res.status(400).json({
                status: 'error',
                message: 'You must agree to the terms and conditions'
            });
        }

        // Check if resume was uploaded
        if (!req.file) {
            return res.status(400).json({
                status: 'error',
                message: 'Please upload your resume'
            });
        }

        // Create new application
        const newApplication = new Application({
            firstName,
            lastName,
            email,
            phone,
            cnic,
            dateOfBirth,
            nationality,
            numberOfSiblings: parseInt(numberOfSiblings) || 0,
            currentAddress,
            city,
            country,
            languages,
            traveledAbroad,
            europeanCountriesVisited: europeanCountries,
            otherCountriesVisited: traveledAbroad === 'Yes' ? otherCountriesVisited : null,
            emergencyContactName,
            emergencyContactPhone,
            studentId: studentId || null,
            currentSemester: currentSemester || null,
            departmentFaculty: departmentFaculty || null,
            expectedGraduation: expectedGraduation || null,
            currentCgpa: currentCgpa ? parseFloat(currentCgpa) : null,
            fatherName,
            fatherProfession,
            motherName,
            motherProfession,
            numberOfSiblingsDetailed: parseInt(numberOfSiblingsDetailed) || 0,
            siblingsDetailedInfo,
            matricMarks: parseFloat(matricMarks),
            matricBoard,
            fscMarks: parseFloat(fscMarks),
            fscBoard,
            bscCgpa: parseFloat(bscCgpa),
            bscGradingSystem,
            university,
            major,
            graduationYear,
            program,
            coverLetter,
            resumePath: req.file.path,
            resumeOriginalName: req.file.originalname
        });

        // Save to database
        await newApplication.save();

        console.log('✅ New application submitted:', email);
        console.log('📊 Application data saved:');
        console.log('   - Student ID:', studentId || 'Not provided');
        console.log('   - Current CGPA:', currentCgpa || 'Not provided');
        console.log('   - Siblings Count:', numberOfSiblingsDetailed);
        console.log('   - Siblings Details:', siblingsDetailedInfo.length, 'sibling(s)');
        console.log('   - Academic Marks: Matric:', matricMarks, '%, FSC:', fscMarks, '%, BSc CGPA:', bscCgpa);

        // Send success response
        res.status(201).json({
            status: 'success',
            message: 'Application submitted successfully! We will review your application and get back to you soon.',
            data: {
                applicationId: newApplication._id,
                applicantName: `${firstName} ${lastName}`,
                email: email,
                program: program,
                submittedAt: newApplication.createdAt
            }
        });

    } catch (error) {
        console.error('Error submitting application:', error);
        
        // Handle duplicate email error
        if (error.code === 11000) {
            return res.status(400).json({
                status: 'error',
                message: 'An application with this email already exists'
            });
        }

        res.status(500).json({
            status: 'error',
            message: 'Failed to submit application. Please try again.',
            error: error.message
        });
    }
});

// Delete application (for admin purposes)
app.delete('/api/applications/:id', async (req, res) => {
    try {
        const application = await Application.findByIdAndDelete(req.params.id);
        
        if (!application) {
            return res.status(404).json({
                status: 'error',
                message: 'Application not found'
            });
        }

        // Delete associated resume file
        if (application.resumePath && fs.existsSync(application.resumePath)) {
            fs.unlinkSync(application.resumePath);
        }

        res.json({
            status: 'success',
            message: 'Application deleted successfully'
        });
    } catch (error) {
        console.error('Error deleting application:', error);
        res.status(500).json({
            status: 'error',
            message: 'Failed to delete application',
            error: error.message
        });
    }
});

// Serve index.html for root route
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'index.html'));
});

// 404 handler for undefined routes
app.use((req, res) => {
    res.status(404).json({
        status: 'error',
        message: 'Route not found'
    });
});

// Error handling middleware
app.use((err, req, res, next) => {
    console.error('Error:', err);
    res.status(err.status || 500).json({
        status: 'error',
        message: err.message || 'Internal server error'
    });
});

// Start server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
    console.log(`🚀 Server is running on http://localhost:${PORT}`);
    console.log(`📁 Frontend: http://localhost:${PORT}`);
    console.log(`🔗 API: http://localhost:${PORT}/api`);
});

