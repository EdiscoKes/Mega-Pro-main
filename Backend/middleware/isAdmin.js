module.exports = (req, res, next) => {
  if (!req.user) {
    return res.status(401).json({ message: 'Unauthorized: No user context' });
  }

  if (req.user.role !== 'admin') {
    return res.status(403).json({ message: 'Access denied: Admins only' });
  }

  next();
};



// const restrictTo = (...allowedRoles) => {
//   return (req, res, next) => {
//     if (!req.user) {
//       return res.status(401).json({ message: 'Unauthorized: No user context' });
//     }

//     if (!allowedRoles.includes(req.user.role)) {
//       return res.status(403).json({ message: 'Access denied: Forbidden' });
//     }

//     next();
//   };
// };

// module.exports = restrictTo;
