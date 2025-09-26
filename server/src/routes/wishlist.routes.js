const express = require('express');
const router = express.Router();
const wishlistController = require('../controllers/wishlist.controller');
const authMiddleware = require('../middlewares/auth.middleware');

router.post('/add', authMiddleware, wishlistController.addToWishlist);
router.post('/remove', authMiddleware, wishlistController.removeFromWishlist);
router.get('/', authMiddleware, wishlistController.getWishlist);

module.exports = router;