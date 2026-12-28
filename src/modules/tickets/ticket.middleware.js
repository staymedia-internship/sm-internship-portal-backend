import jwt from 'jsonwebtoken'

export const authenticate = async (req, res, next) => {
    const secret = process.env.JWT_SECRET;
    if(!secret){
        return res.status(401).json({message:"JWT is not defined in the environment variable"});
    }
    const header = req.headers.authorization;
    if(!header || !header.startsWith("Bearer ")){
        return res.status(401).json({message: "Missing or Invalid token"});
    }
    const token = header.split(" ")[1];
    try{
        const decode = jwt.verify(token, secret);
        req.user = {
            id:decode.id,
            role: decode.role,
        }
        next();
    }catch(err){
        res.status(401).json({message: "Invalid or Expired token"});
    }
}
