import jwt from "jsonwebtoken";
import { AuthPayload } from "../types/auth.type";

export const authMiddleware = async (req: any, res: any, next: any) => {
    // 1. Kiểm tra Authorization header
    const authHeader = req.headers.authorization;
     if(!authHeader) {
        return res.status(401).json({ error: "Authorization header missing" });
    }
    // 2. Tách Bearer và token
    const [scheme, token] = authHeader.split(' ');
     if(scheme !== 'Bearer'  || !token) {
        return res.status(401).json({ error: "Invalid authorization schema" });
    }
    // 3. Kiểm tra JWT_SECRET
    const secret = process.env.JWT_SECRET;
    if (!secret) {
        return res.status(500).json({ error: "JWT secret not configured" });
    }

    try {
    // 4. Xác thực JWT
        const decodeToken = jwt.verify(token, secret) as AuthPayload ;

    // 5. Lưu thông tin user vào request
        req.user = {
        id: decodeToken.id,
        email: decodeToken.email,
        role: decodeToken.role,
        };

        // 6. Chuyển sang middleware/controller tiếp theo
        next();
    } catch (error) {
        console.error("JWT verification error:", error);
        return res.status(401).json({ error: "Invalid or expired token" });
    }
    console.log(req.user?.id);
    console.log(req.user?.email);
    console.log(req.user?.role);
}
