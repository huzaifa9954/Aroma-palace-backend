import Usermodel from '../models/user.js'
import bcrypt from 'bcryptjs';

// +++++++++++
// Registration 
// ++++++++++++
const registration = async (req, res) => {
    try {
        const { name, address, phone, email, password } = req.body;

        // Basic validation
        if (!name || !address || !phone || !email || !password) {
            return res.status(400).json({
                success: false,
                message: "All fields are required"
            });
        }

        // Email validation
        if (!email.includes("@")) {
            return res.status(400).json({
                success: false,
                message: "Please enter a valid email"
            });
        }

        // Password validation
        if (password.length < 6) {
            return res.status(400).json({
                success: false,
                message: "Password must be at least 6 characters"
            });
        }

        // Check existing user
        const user = await Usermodel.findOne({ email: email });

        if (user) {
            return res.status(400).json({
                success: false,
                message: "User already exists in database"
            });
        }

        // Password hashing
        const salt = bcrypt.genSaltSync(10);
        const hash = bcrypt.hashSync(password, salt);

        // Create user
        const createUser = await Usermodel.create({
            name,
            address,
            phone,
            email,
            password: hash
        });

        return res.status(201).json({
            success: true,
            message: "Account created successfully. Now please login.",
            token: await createUser.createToken(),
            role: createUser.role
        });

    } catch (error) {
        console.log(error);

        return res.status(500).json({
            success: false,
            message: "Registration Internal error"
        });
    }
};


// +++++++++++
// Login 
// ++++++++++++

const login = async (req, res) => {
    try {
        const { email, password } = req.body;

        // Basic validation
        if (!email || !password) {
            return res.status(400).json({
                success: false,
                message: "Email and password are required"
            });
        }

        // Email validation
        if (!email.includes("@")) {
            return res.status(400).json({
                success: false,
                message: "Please enter a valid email"
            });
        }

        // Password validation
        if (password.length < 6) {
            return res.status(400).json({
                success: false,
                message: "Password must be at least 6 characters"
            });
        }

        // Check user
        const user = await Usermodel.findOne({ email: email });

        if (!user) {
            return res.status(400).json({
                success: false,
                message: "Email not found in Database"
            });
        }

        // Compare password
        const comparePassword = await bcrypt.compare(
            password,
            user.password
        );

        if (!comparePassword) {
            return res.status(400).json({
                success: false,
                message: "Invalid credentials"
            });
        }

        // Login successful
        return res.status(200).json({
            success: true,
            message: "Login Successfully.",
            name: user.name,
            phone: user.phone,
            email: user.email,
            role: user.role,
            token: await user.createToken()
        });

    } catch (error) {
        console.log(error);

        return res.status(500).json({
            success: false,
            message: "Login Internal error"
        });
    }
};




// +++++++++++
// userData 
// ++++++++++++
const userData = (req, res) => {
    try {
        const userData = req.user
        console.log(userData)
        res.status(200).json({ msg: userData })
    } catch (error) {
        console.log(error

        )
    }
}
export { registration, login,userData }