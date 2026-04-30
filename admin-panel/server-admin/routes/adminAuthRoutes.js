const router              = require('express').Router();
const adminAuthController = require('../controllers/adminAuthController');
const adminAuthMiddleware = require('../middleware/adminAuthMiddleware');

router.post('/register', adminAuthController.registerAdmin);
router.post('/login',    adminAuthController.loginAdmin);
router.get('/me',        adminAuthMiddleware, adminAuthController.getMe);

module.exports = router;
