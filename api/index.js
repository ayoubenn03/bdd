const express = require('express');
const connectDB = require('./connectDB');
const User = require('./User'); 
const cors = require('cors');

const app = express();
const PORT = 3000;
app.use(cors());
app.use(express.json());


connectDB();

app.post('/api/users', async (req, res) => {
    try {
        const newUser = new User(req.body);
        const user = await newUser.save();
        res.status(201).json(user); 
    } catch (err) {
        res.status(400).json({ msg: 'Erreur lors de la création de l\'utilisateur', error: err.message });
    }
});


app.get('/api/users', async (req, res) => {
    try {
        const users = await User.find().select('-__v'); 
        res.json(users);
    } catch (err) {
        res.status(500).json({ msg: 'Error', error: err.message });
    }
});


app.get('/api/users/:id', async (req, res) => {
    try {
        const user = await User.findById(req.params.id);

        if (!user) {
            return res.status(404).json({ msg: 'Utilisateur not found' });
        }
        res.json(user);
    } catch (err) {
        res.status(500).json({ msg: 'Error', error: err.message });
    }
});


app.put('/api/users/:id', async (req, res) => {
    try {
        const user = await User.findByIdAndUpdate(
            req.params.id, 
            req.body, 
            { new: true, runValidators: true } 
        );

        if (!user) {
            return res.status(404).json({ msg: 'Utilisateur not found' });
        }
        res.json(user);
    } catch (err) {
        res.status(400).json({ msg: 'Error', error: err.message });
    }
});


app.delete('/api/users/:id', async (req, res) => {
    try {
        const user = await User.findByIdAndDelete(req.params.id);

        if (!user) {
            return res.status(404).json({ msg: 'Utilisateur non found' });
        }

        res.json({ msg: 'Utilisateur supprimé avec succès', user });
    } catch (err) {
        res.status(500).json({ msg: 'Erreur serveur', error: err.message });
    }
});


app.listen(PORT, () => console.log(`Serveur démarré sur le port ${PORT}`));