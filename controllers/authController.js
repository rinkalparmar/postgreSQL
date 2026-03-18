const db = require("../config/db");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

exports.signup = async (req, res) => {
  try {
    const { name, email, password, role } = req.body;

    const findEmail = await db.query("SELECT * FROM auth WHERE email=$1", [
      email,
    ]);

    if (findEmail.rows.length > 0) {
      return res.status(400).json({ message: "Email already exists" });
    }

    const hashPassword = await bcrypt.hash(password, 10);

    const result = await db.query(
      "INSERT INTO auth(name, email, password, role) VALUES($1, $2, $3, $4) RETURNING *",
      [name, email, hashPassword, role],
    );

    res.json({
      message: "User created successfully",
      data: result.rows[0],
    });
  } catch (error) {
    return res.status(500).json({ error: error.message });
  }
};

exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;

    const findUser = await db.query("SELECT * FROM auth WHERE email=$1", [
      email,
    ]);

    if (!findUser.rows.length > 0) {
      return res.status(400).json({ message: "User not found" });
    }

    const comparePassword = await bcrypt.compare(
      password,
      findUser.rows[0].password,
    );

    if (!comparePassword) {
      return res.status(400).json({ message: "Invalid password" });
    }

    const token = jwt.sign(
      {
        id: findUser.rows[0].id,
        role: findUser.rows[0].role,
      },
      process.env.JWT_SECRET,
      { expiresIn: process.env.EXPIRES_IN },
    );

    res.status(200).json({ message: "User logged in successfully", token });
  } catch (error) {
    return res.status(500).json({ error: error.message });
  }
};
