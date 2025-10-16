module.exports = (...roles) =>{
  return (req , res , next) =>{
    if(!roles.includes(req.decoded.role)){
        return res.status(401).json("this role is not authorized");
    }
    next();
  }
}