const jwt = require("jsonwebtoken");

const authMiddleware = (req, res, next) => {
    try {
        // Check Authorization Header
        const authHeader = req.headers.authorization;

        if (!authHeader || !authHeader.startsWith("Bearer ")) {
            return res.status(401).json({
                status: false,
                message: "No Token Provided"
            });
        }

        // Extract token
        const token = authHeader.split(" ")[1];

        if (!token) {
            return res.status(401).json({
                status: false,
                message: "Token Missing"
            });
        }

        // Verify token
        const decoded = jwt.verify(token, process.env.JWT_SECRET);

        // Attach user info to request
        req.user = decoded;

        next(); // continue
    } 
    catch (error) {
        return res.status(401).json({
            status: false,
            message: "Invalid or Expired Token",
            error: error.message
        });
    }
};

module.exports = authMiddleware;



// const jwt = require("jsonwebtoken");

// const authMiddleware = (req, res, next) => {
//     try {
//         // Check if Authorization header exists
//         const authHeader = req.headers.authorization;

//         if (!authHeader || !authHeader.startsWith("Bearer")) {
//             return res.status(401).json({
//                 status: false,
//                 message: "No Token Provided...!"
//             });
//         }

//         // Token format: "Bearer <token>"
//         const token = authHeader.split(" ")[1];

//         // if (!token) {
//         //     return res.status(401).json({
//         //         status: false,
//         //         message: "Invalid Token Format...!"
//         //     });
//         // }

//         // Verify Token
//         const decoded = jwt.verify(token, process.env.JWT_SECRET);

//         // Attach user data to request
//         req.user = decoded;

//         next(); // Continue to next controller

//     } 
    
//     catch (error) {
//         return res.status(401).json({
//             status: false,
//             message: "Invalid or Expired Token...!",
//             error: error.message
//         });
//     }
// };

// module.exports = authMiddleware;
