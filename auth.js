// const auth = (req, res, next) => {
//     const token = req.headers.authorization;

//     if(!token) {
//         return res.status(401).json({message: "No token"})
//     }
//     try {
//         const decoded = jwt.verify(token, "SECRET_KEY")
//         req.userId = decoded.id;
//         next()
//     } catch {
//         res.status(401).json({message: "Invalid token"})
//     }
// }


const auth = (req, res, next) =>{
  const token = req.headers.authorization;

  if(!token) {
    return res.status(401).json({message: "No Token"})
  }
  try {
    const decoded = jwt.verify(token, "SECRET_KEY")
    req.userId = decoded.userId;
    next()
  } catch {
    res.status(401).json({message: "invalid token"})
  }
}