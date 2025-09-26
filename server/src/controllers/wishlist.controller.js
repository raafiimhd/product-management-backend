const wishlistService = require('../services/wishlist.service');

const addToWishlist = async (req, res) => {
  try {
    const wishlist = await wishlistService.addToWishlist(req.user._id, req.body.productId);
    res.status(200).json(wishlist);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

const removeFromWishlist = async (req, res) => {
  try {
    const wishlist = await wishlistService.removeFromWishlist(req.user._id, req.body.productId);
    res.status(200).json(wishlist);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

const getWishlist = async (req, res) => {
  try {
    const wishlist = await wishlistService.getWishlist(req.user._id);
    res.status(200).json(wishlist);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

module.exports = { addToWishlist, removeFromWishlist, getWishlist };