const db = require("../config/db");

exports.create = async (req, res) => {
  try {
    const { name, email } = req.body;

    const result = await db.query(
      "INSERT INTO users(name, email) VALUES($1, $2) RETURNING *",
      [name, email],
    );

    res.json({
      message: "User created successfully",
      data: result.rows[0],
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.getAllUsers = async (req, res) => {
  try {
    const result = await db.query("SELECT * FROM users ORDER BY id DESC ");
    res.json({
      message: "Users fetched successfully",
      data: result.rows,
    });
  } catch (error) {
    res
      .status(500)
      .json({ message: "something went wrong", error: error.message });
  }
};

exports.getUserById = async (req, res) => {
  try {
    const { id } = req.params;

    const result = await db.query("SELECT * FROM users WHERE id=$1", [id]);

    res.json({
      message: "User fetched successfully By Id",
      data: result.rows[0],
    });
  } catch (error) {
    res
      .status(500)
      .json({ message: "something went wrong", error: error.message });
  }
};

exports.delete = async (req, res) => {
  try {
    const { id } = req.params;

    const result = await db.query("DELETE FROM users WHERE id=$1 RETURNING *", [
      id,
    ]);

    res.json({
      message: "User deleted successfully",
      data: result.rows[0],
    });
  } catch (error) {
    res
      .status(500)
      .json({ message: "something went wrong", error: error.message });
  }
};

exports.update = async (req, res) => {
  try {
    const { id } = req.params;
    const { name, email } = req.body;

    const result = await db.query(
      `UPDATE users
       SET name = COALESCE($1, name),
           email = COALESCE($2, email)
       WHERE id = $3
       RETURNING *`,
      [name, email, id],
    );

    res.json({
      message: "User updated successfully",
      data: result.rows[0],
    });
  } catch (error) {
    return res
      .status(500)
      .json({ message: "Internal server error", error: error.message });
  }
};
