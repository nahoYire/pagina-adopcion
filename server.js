const express = require('express');
const app = express();
const path = require('path');
const fs = require('fs');
const multer = require('multer');

// Middleware para manejar solicitudes JSON y de formularios
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Crea la carpeta de uploads si no existe
const uploadsDir = path.join(__dirname, 'public', 'uploads');
if (!fs.existsSync(uploadsDir)) {
    fs.mkdirSync(uploadsDir);
}

// Configuración de Multer para la subida de archivos
const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, 'public/uploads/');
    },
    filename: (req, file, cb) => {
        cb(null, Date.now() + path.extname(file.originalname)); // Agrega la fecha al nombre del archivo para que no se repitan
    }
});
const upload = multer({ storage: storage });

// Servir archivos estáticos desde la carpeta 'public'
app.use(express.static('public'));

// Variables de datos (simulando una base de datos)
let pets = [];
let comments = [];
let adoptions = [];

// Rutas de la API
// Obtener todas las mascotas
app.get('/api/pets', (req, res) => {
    res.json(pets);
});

// Agregar una nueva mascota (AHORA CON MULTER)
app.post('/api/pets', upload.single('image'), (req, res) => {
    if (!req.file) {
        return res.status(400).json({ message: 'Error: No se ha subido ningún archivo.' });
    }
    const newPet = {
        _id: Date.now().toString(),
        type: req.body.type,
        name: req.body.name,
        sexo: req.body.sexo,
        size: req.body.size,
        age: req.body.age,
        character: req.body.character,
        image: `/uploads/${req.file.filename}`, // Guarda la ruta de la imagen
        addedDate: new Date()
    };
    pets.push(newPet);
    res.status(201).json({ message: 'Mascota agregada correctamente.', pet: newPet });
});

// Obtener comentarios
app.get('/api/comments', (req, res) => {
    res.json(comments);
});

// Agregar un nuevo comentario
app.post('/api/comments', (req, res) => {
    const newComment = {
        _id: Date.now().toString(),
        name: req.body.name,
        message: req.body.message,
        createdAt: new Date()
    };
    comments.push(newComment);
    res.status(201).json({ message: 'Comentario agregado correctamente.', comment: newComment });
});

// Obtener adopciones
app.get('/api/adoptions', (req, res) => {
    res.json(adoptions);
});

// Registrar una nueva adopción
app.post('/api/adoptions', (req, res) => {
    const petAdopted = pets.find(p => p._id === req.body.petId);
    if (!petAdopted) {
        return res.status(404).json({ message: 'Mascota no encontrada.' });
    }

    const newAdoption = {
        _id: Date.now().toString(),
        adopterName: req.body.name,
        petName: petAdopted.name,
        adoptionDate: new Date()
    };
    adoptions.push(newAdoption);
    
    // Remueve la mascota de la lista de disponibles
    pets = pets.filter(p => p._id !== req.body.petId);

    res.status(201).json({ message: 'Solicitud de adopción enviada con éxito.', adoption: newAdoption });
});

// Puerto del servidor
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Servidor escuchando en el puerto ${PORT}`);
});