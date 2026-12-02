const jwt = require('jsonwebtoken')

let  auth = async(req,res,next)=>{
    const authHeader = req.headers.authorization;

        if (!authHeader) {
            return res.status(401).json({
                msg: 'Unauthorized access, token is required 🟥'
            });
        }

        const token = authHeader.split(' ')[1];
    try{
        if(!token){
            return res.status(401).json({msg:'Unauthorized access, token is required 🟥'})
        }
      req.user = await jwt.verify(token,process.env.JWTSECRET)
      next();
    }catch(err){
        return res.status(401).json({msg:'Authentication is failed 🟥'})
    }
}
module.exports = auth