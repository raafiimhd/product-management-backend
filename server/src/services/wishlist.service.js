const User = require('../models/user.model');
const Product = require('../models/product.model');

const addToWishlist = async (userId, productId) => {
  const user = await User.findById(userId);
  if (!user) throw new Error('User not found');
  if (user.wishlist.includes(productId)) throw new Error('Product already in wishlist');
  user.wishlist.push(productId);
  await user.save();
  return user.wishlist;
};

const removeFromWishlist = async (userId, productId) => {
  const user = await User.findById(userId);
  if (!user) throw new Error('User not found');
  user.wishlist = user.wishlist.filter(id => id.toString() !== productId);
  await user.save();
  return user.wishlist;
};

const getWishlist = async (userId) => {
  const user = await User.findById(userId).populate('wishlist');
  if (!user) throw new Error('User not found');
  return user.wishlist;
};

module.exports = { addToWishlist, removeFromWishlist, getWishlist };