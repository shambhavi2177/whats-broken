// module.exports = router;
const express = require('express');
const Issues = require('../models/Issues.js');

const router = express.Router();

// GET all issues with pagination
router.get('/', async (req, res) => {
    try {
        const page = parseInt(req.query.page) || 1;
        const limit = 6;
        const skip = (page - 1) * limit;

        // Read filter from query (default: all)
        const statusFilter = req.query.status && req.query.status !== 'all' 
            ? { status: req.query.status } 
            : {};

        // Count issues with filter applied
        const totalIssues = await Issues.countDocuments(statusFilter);
        const totalPages = Math.ceil(totalIssues / limit);

        // Get issues with filter + pagination
        const issues = await Issues.find(statusFilter)
            .sort({ createdAt: -1 })
            .skip(skip)
            .limit(limit);

        res.render('issues', { 
            issues,
            currentPage: page,
            totalPages,
            totalIssues,
            selectedStatus: req.query.status || 'all'
        });

    } catch (err) {
        console.error('Error fetching issues:', err);
        res.status(500).render('error', { error: 'Failed to load issues' });
    }
});

// router.get('/', async (req, res) => {
//     try {
//         const page = parseInt(req.query.page) || 1; // Current page (default: 1)
//         const limit = 6; // Number of issues per page
//         const skip = (page - 1) * limit; // Calculate how many documents to skip

//         // Get total count of issues for pagination
//         const totalIssues = await Issues.countDocuments();
//         const totalPages = Math.ceil(totalIssues / limit);

//         // Get paginated issues sorted by creation date (newest first)
//         const issues = await Issues.find()
//             .sort({ createdAt: -1 }) // -1 for descending (newest first)
//             .skip(skip)
//             .limit(limit);

//         res.render('issues', { 
//             issues,
//             currentPage: page,
//             totalPages,
//             totalIssues
//         });

//     } catch (err) {
//         console.error('Error fetching issues:', err);
//         res.status(500).render('error', { error: 'Failed to load issues' });
//     }
// });

// POST a new issue
// router.post('/', async (req, res) => {
//     try {
//         // Create new issue with current timestamp
//         const newIssue = new Issues({
//             ...req.body,
//             status: req.body.status || 'open', // Default status
//             createdAt: new Date() // Add current timestamp
//         });
        
//         const savedIssue = await newIssue.save();
//         res.redirect('/issues');
        
//     } catch (err) {
//         console.error('Error creating issue:', err);
//         res.status(400).render('error', { error: 'Failed to create issue' });
//     }
// });

router.post('/', async (req, res) => {
    try {
        // Create new issue with default "open" status and current timestamp
        const newIssue = new Issues({
            ...req.body,
            status: 'open', // Always default to "open"
            createdAt: new Date()
        });

        await newIssue.save();
        res.redirect('/issues');

    } catch (err) {
        console.error('Error creating issue:', err);
        res.status(400).render('error', { error: 'Failed to create issue' });
    }
});



module.exports = router;
