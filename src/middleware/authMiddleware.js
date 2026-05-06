
const jwt = require('jsonwebtoken');
require('dotenv').config();

const protect = (req, res, next) => {
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith("Bearer ")) {
        return res.status(401).json({
            message: "No token provided or invalid format"
        });
    }

    const token = authHeader.split(" ")[1];

    jwt.verify(token, process.env.JWT_SECRET, (err, user) => {
        if (err) {
            return res.status(401).json({
                message: "Authentication failed, invalid token"
            });
        }

        if (!user.role || (user.role !== 'admin' && user.role !== 'user')) {
            return res.status(403).json({
                message: "Access denied, insufficient permissions"
            });
        }

        req.user = user;
        next();
    });
};

module.exports = { protect };


// const jwt = require('jsonwebtoken');
// require('dotenv').config();

// const protect = async (req,res,next) => {
//     const token = req.header('Authorization')?.split(' ')[1];
//     if (!token) {
//         res.status(401);
//         throw new Error("Authentication failed, no token provided");
//     }
//     jwt.verify(token, process.env.JWT_SECRET, (err, user) => {
//         if (err) {
//             res.status(401);
//             throw new Error("Authentication failed, invalid token");
//         }
//         if(user.role !== 'admin' && user.role !== 'user') {
//             res.status(403);
//             throw new Error("Access denied, insufficient permissions");
//         }
//         req.user = user;
//         next();
//     });
// };
// module.exports = { protect };