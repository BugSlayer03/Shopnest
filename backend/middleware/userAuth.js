import jwt from 'jsonwebtoken'

const userAuth = async (req, res, next) => {
    try {
        const token = req.cookies.token;

        if (!token) {
            return res.status(401).json({
                success: false,
                message: "Not Authorized"
            });
        }

        const decoded = jwt.verify(
            token,
            process.env.JWT_SECRET
        );

        req.body.userId = decoded.id;

        next();
    } catch (error) {
        // console.log(error);
        // res.json({ success: false, message: error.message })

        return res.status(401).json({
            success: false,
            message: 'Invalid or expired token'
        })
    }
}

export default userAuth;