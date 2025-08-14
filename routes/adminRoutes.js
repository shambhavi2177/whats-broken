// const express = require('express');
// const router = express.Router();
// const Issues = require('../models/Issues'); // Adjust path to your model
// const methodOverride = require('method-override');

// // Method override middleware
// router.use(methodOverride('_method'));

// // GET /admin → login form
// router.get('/', (req, res) => {
//     res.render('admin', { error: null });
// });

// // POST /admin → check password
// router.post('/', (req, res) => {
//     const { password } = req.body;
//     if (password === process.env.ADMIN_PASSWORD) {
//         res.redirect('/admin/issues');
//     } else {
//         res.render('admin', { error: 'Invalid password' });
//     }
// });

// // GET /admin/issues → list all issues
// router.get('/issues', async (req, res) => {
//     const issues = await Issues.find().sort({ createdAt: -1 });
//     res.render('admin-list', { issues });
// });

// // PUT /admin/issues/:id → update status
// router.put('/issues/:id', async (req, res) => {
//     try {
//         await Issues.findByIdAndUpdate(req.params.id, { status: req.body.status });
//         res.redirect('/admin/issues');
//     } catch (err) {
//         console.error('Error updating status:', err);
//         res.status(500).send('Server error');
//     }
// });

// module.exports = router;


const express = require('express');
const router = express.Router();
const Issues = require('../models/Issues');
const methodOverride = require('method-override');
const requireAdmin = require('../middleware/requireAdmin');

router.use(methodOverride('_method'));

// Login page
router.get('/', (req, res) => {
    res.render('admin',
        { 
        error: null,
        hint: '"______" a day, keeps the doctor away.' 
    });
});

// Login action
router.post('/', (req, res) => {
    const { password } = req.body;
    if (password === process.env.ADMIN_PASSWORD) {
        req.session.isAdmin = true;
        res.redirect('/admin/issues');
    } else {
        res.render('admin', { error: 'Invalid password', hint: '"______" a day, keeps the doctor away.' });
    }
});

// Admin issue list (protected)
router.get('/issues', requireAdmin, async (req, res) => {
    const issues = await Issues.find().sort({ createdAt: -1 });
    res.render('admin-list', { issues });
});

// Update issue status (protected)
router.put('/issues/:id', requireAdmin, async (req, res) => {
    try {
        await Issues.findByIdAndUpdate(req.params.id, { status: req.body.status });
        res.redirect('/admin/issues');
    } catch (err) {
        console.error('Error updating status:', err);
        res.status(500).send('Server error');
    }
});

module.exports = router;

