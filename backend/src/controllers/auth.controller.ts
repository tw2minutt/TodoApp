import { Request, Response } from "express";
import { login, register } from "../services/auth.service";
import { getUserById } from "../services/auth.service";
import jwt from "jsonwebtoken";

export const registerController = async (req: Request, res: Response) => {
    try {
        console.log("Register User:", req.body)
        const user = await register(req.body);
        res.status(201).json({ message: "Registration successful", user });
    } catch (error) {
        res.status(400).json({ error: (error as Error).message });
    }
}

export const loginController = async (req: Request, res: Response) => {
    try {
        const user = await login(req.body);
        const token = jwt.sign(
            {
                id: user.id,
                email: user.email,
                role: user.role,
            },
            process.env.JWT_SECRET as string,
            { expiresIn: "1h" }
        );
        res.status(200).json({ message: "Login successful", user, token });
    } catch (error) {
        res.status(400).json({ error: (error as Error).message });
    }
}

export const getMeController = async (req: Request, res: Response) => {
    try {
        const userId = req.user!.id;
        const user = await getUserById(userId);
        if(!user) {
            return res.status(404).json({ error: "User not found" });
        }
        return res.status(200).json({ message: "User retrieved successfully", user });
    } catch (error) {
        res.status(400).json({ error: (error as Error).message });
    }
}
