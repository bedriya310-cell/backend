const jwt = require("jsonwebtoken");

const authMiddleware = (req, res, next) => {

    const token = req.headers.authorization;

    if(!token){
        return res.status(401).json({message:"Access denied. No token provided"});
    }

    try{
        const authheader = token.split(" ")[1];

        const verified = jwt.verify(authheader, "secretkey");

        req.user = verified;

        next();

    }catch(error){

        res.status(400).json({message:"Invalid token"});

    }

};

module.exports = authMiddleware;