const bcrypt = require('bcrypt')
const jwt = require('jsonwebtoken')

const { createUser, findUserByEmail } = require('../data/users.js')

async function signup(req, res) {
    const { name, email, password, preferences } = req.body

    if (!email) return res.status(400).json({ error: "Email is required" });

    if (!password) return res.status(400).json({ error: "Password is required" });

    const existing = findUserByEmail(email)
    if(existing){
        return res.status(400).json({error: "User already exists" })
    }

    const hashed = await bcrypt.hash(password, 10)
    const newUser = createUser({
        name,
        email,
        password: hashed,
        preferences: preferences || []
    })
    res.status(201).json({ message: "Signup successful", user: newUser })   
}

async function login(req, res) {
    const { email, password } = req.body;

    const user = findUserByEmail(email);
    if (!user) return res.status(401).json({ error: "Invalid credentials" });

    const match = await bcrypt.compare(password, user.password);
    if (!match)
        return res.status(401).json({ error: "Invalid credentials" });

    const token = jwt.sign(
        { id: user.id, email: user.email },
        process.env.JWT_SECRET,
        { expiresIn: "1h" }
    );

    res.status(200).json({ message: "Login successful", token });
}


module.exports = {
    signup,
    login,
};