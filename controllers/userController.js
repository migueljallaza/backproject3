const pool = require('../config/db');

// Obtener todos los usuarios (protegida)
const getUsers = async (req, res) => {
  try {
    const [users] = await pool.execute('SELECT id, username, email, created_at FROM users');
    res.json(users);
  } catch (error) {
    res.status(500).json({ message: 'Error en el servidor.', error });
  }
};

// Obtener un usuario por ID (protegida)
const getUserById = async (req, res) => {
    const { id } = req.params;
    try {
        const [users] = await pool.execute('SELECT id, username, email, created_at FROM users WHERE id = ?', [id]);
        if (users.length === 0) {
            return res.status(404).json({ message: 'Usuario no encontrado.' });
        }
        res.json(users[0]);
    } catch (error) {
        res.status(500).json({ message: 'Error en el servidor.', error });
    }
};

// Actualizar un usuario (protegida)
const updateUser = async (req, res) => {
    const { id } = req.params;
    const { username, email } = req.body;
    try {
        const [result] = await pool.execute(
            'UPDATE users SET username = ?, email = ? WHERE id = ?',
            [username, email, id]
        );
        if (result.affectedRows === 0) {
            return res.status(404).json({ message: 'Usuario no encontrado.' });
        }
        res.json({ message: 'Usuario actualizado exitosamente.' });
    } catch (error) {
        res.status(500).json({ message: 'Error en el servidor.', error });
    }
};

// Eliminar un usuario (protegida)
const deleteUser = async (req, res) => {
    const { id } = req.params;
    try {
        const [result] = await pool.execute('DELETE FROM users WHERE id = ?', [id]);
        if (result.affectedRows === 0) {
            return res.status(404).json({ message: 'Usuario no encontrado.' });
        }
        res.json({ message: 'Usuario eliminado exitosamente.' });
    } catch (error) {
        res.status(500).json({ message: 'Error en el servidor.', error });
    }
};


module.exports = { getUsers, getUserById, updateUser, deleteUser };