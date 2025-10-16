const jwt = require('jsonwebtoken');
const httpStatusText = require('./utils/httpStatusText');

const verifyToken = (req, res, next) => {
    const authHeader = req.headers['authorization'] || req.headers['Authorization'];
    if (!authHeader) {
        return res.status(401).json({ status:httpStatusText.FAIL , message: 'Access token is required' });
    }

    const token = authHeader.split(' ')[1];
    // console.log('Token:', token);

    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET_KEY); 
        req.decoded = decoded;
        next();   
    } catch (error) {
        return res.status(403).json({ status: httpStatusText.FAIL, message: 'Invalid or expired token' , data:error });
        
    }
};

module.exports = verifyToken;
