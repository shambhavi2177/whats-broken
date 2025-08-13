// // routes/issueRoutes.js
// const express = require('express');
// const Issues = require('../models/Issues.js');

// const router = express.Router();

// // GET all issues
// router.get('/', async (req, res) => {
//     try {
//         const issues = await Issues.find();
//         // res.status(200).json(issues);
//         res.status(200).render('issues',{ issues });
//     } catch (err) {
//         res.status(500).json({ error: err.message });
//     }
// });

// // POST a new issue
// router.post('/', async (req, res) => {
//     try {
//         const newIssue = new Issues(req.body);
//         const savedIssue = await newIssue.save();
//         res.redirect('/issues')
//         // res.status(201).json(savedIssue);
//     } catch (err) {
//         res.status(400).json({ error: err.message });
//     }
// });

// module.exports = router;
const express = require('express');
const Issues = require('../models/Issues.js');

const router = express.Router();

// GET all issues with pagination
router.get('/', async (req, res) => {
    try {
        const page = parseInt(req.query.page) || 1; // Current page (default: 1)
        const limit = 6; // Number of issues per page
        const skip = (page - 1) * limit; // Calculate how many documents to skip

        // Get total count of issues for pagination
        const totalIssues = await Issues.countDocuments();
        const totalPages = Math.ceil(totalIssues / limit);

        // Get paginated issues sorted by creation date (newest first)
        const issues = await Issues.find()
            .sort({ createdAt: -1 }) // -1 for descending (newest first)
            .skip(skip)
            .limit(limit);

        res.render('issues', { 
            issues,
            currentPage: page,
            totalPages,
            totalIssues
        });

    } catch (err) {
        console.error('Error fetching issues:', err);
        res.status(500).render('error', { error: 'Failed to load issues' });
    }
});

// POST a new issue
router.post('/', async (req, res) => {
    try {
        // Create new issue with current timestamp
        const newIssue = new Issues({
            ...req.body,
            status: req.body.status || 'open', // Default status
            createdAt: new Date() // Add current timestamp
        });
        
        const savedIssue = await newIssue.save();
        res.redirect('/issues');
        
    } catch (err) {
        console.error('Error creating issue:', err);
        res.status(400).render('error', { error: 'Failed to create issue' });
    }
});

module.exports = router;
