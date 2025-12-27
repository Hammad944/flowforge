import { Router } from "express";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import { User, AuthPayload } from "@flowforge/shared";

const router = Router();

const users: User  [] = [];

const JWT_SECRET = "supersecret";

//Register 
router.post("/register", async(req, res) => {
    const { email, password, name, role } = req.body;

    const hashed = await bcrypt.hash(password, 10);
    const newUser: User & {password: string} = {
        id: (users.length + 1).toString(),
    email,
    name,
    role: role || "user",
    password: hashed
    }
    users.push(newUser);

    const token = jwt.sign({
        id: newUser.id
    }, JWT_SECRET, { expiresIn: "1h"});

    const payload:AuthPayload = { token, user: newUser};
    delete (payload.user).password;

});

router.post("/login", async(req, res) => {
    const { email, password} = req.body;
    const user = users.find(u => u.email === email);
    if(!user) return res.status(401).json({error: "Invalid credentials"});

    const match = await bcrypt.compare(password, user.password as string);
    if(!match) return res.status(401).json({ error: "Invalid credentials"});

    const token = jwt.sign({
        id: user.id
    }, JWT_SECRET, { expiresIn: '1h'});
    const payload:AuthPayload = { token, user};
    delete (payload.user).password;

    res.json(payload);
});

export default router;