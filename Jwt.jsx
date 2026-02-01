// const jwt = require("jsonwebtoken");

// function verifyToken  (req, res, next)  {
//     const token = req.headers.authorization?.split(" ")[1];

//     if(!token) {
//         return res.status(401).send("Access denied");
//     }
//     try{
//      const decoded = jwt.verify(token, process.env.JWT_SECRET);
//      req.user = decoded
//        next();
//     }catch (err) {
//         res.status(403).send("invalid token")
//     }
// }

// const jwt = require("jsonwebtoken");

// function verifyToken (req, res, next) {
//   const token = req.headers.authorization?.split(" ")[1]

//   if(!token) {
//     return res.status(401).send("Access denied")
//   }
//   try{
//     const decoded = jwt.verify(token, process.env.JWT_SECRETE):
//     req.user = decoded
//     next();
//   } catch (err) {
//     res.status(403).send("invalid token")
//   }
// }



// const jwt (req, res, next) {
//     const token = req.headers.authorization?.plit(" ")[1]

//     if(!token) {
//         return res.status(401).send("Access denied")
//     }
//     try {
//         const decoded = jwt.verify(token, process.env.JWT_SECRETE);
//         req.user = decoded
//         next()
//         res.status(403).send("invalid token")
//     }
// }

