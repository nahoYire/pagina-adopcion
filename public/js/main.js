// public/js/main.js (CÓDIGO COMPLETO Y CORREGIDO)
document.addEventListener('DOMContentLoaded', () => {

    // Lógica para la música
    const musicToggleButton = document.getElementById('music-toggle-btn');
    const backgroundAudio = document.getElementById('background-audio');
    let isPlaying = false;
    musicToggleButton.addEventListener('click', () => {
        if (isPlaying) {
            backgroundAudio.pause();
            musicToggleButton.textContent = '▶';
        } else {
            backgroundAudio.play();
            musicToggleButton.textContent = '⏸';
        }
        isPlaying = !isPlaying;
    });

    // Lógica para navegación entre secciones
    const navLinks = document.querySelectorAll('.nav-menu a');
    const sections = document.querySelectorAll('.page-section');
    const heroSection = document.getElementById('inicio');

    const showSection = (sectionId) => {
        sections.forEach(section => {
            section.style.display = 'none';
        });

        const targetSection = document.getElementById(sectionId);
        if (targetSection) {
            targetSection.style.display = 'block';
        }

        if (sectionId === 'inicio') {
            heroSection.style.display = 'flex';
        } else {
            heroSection.style.display = 'none';
        }
    };

    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const sectionId = e.target.getAttribute('href').substring(1);
            showSection(sectionId);
        });
    });

    showSection('inicio');

    // Lógica para la Galería de Mascotas y Favoritos
    const petGrid = document.getElementById('pet-grid');
    const favoritesGrid = document.getElementById('favorites-grid');
    const noFavoritesMessage = document.getElementById('no-favorites-message');
    const adoptionsGrid = document.getElementById('adoptions-grid');
    const noAdoptionsMessage = document.getElementById('no-adoptions-message');

    // Variables para el modal de Adopción
    const adoptionModal = document.getElementById('adoption-modal');
    const adoptionCloseBtn = adoptionModal.querySelector('.close-btn');
    const modalPetInfo = document.getElementById('modal-pet-info');
    const modalAdoptBtn = document.getElementById('modal-adopt-btn');

    // Variables para el modal de Agregar Mascota
    const addPetModal = document.getElementById('add-pet-modal');
    const addPetCloseBtn = addPetModal.querySelector('.close-btn');
    const addPetBtn = document.getElementById('add-pet-btn');
    const addPetForm = document.getElementById('add-pet-form');
    
    // Función para crear una tarjeta de mascota
    const createPetCard = (pet) => {
        const petCard = document.createElement('div');
        petCard.className = 'pet-card';
        petCard.innerHTML = `
            <img src="${pet.image}" alt="Foto de ${pet.name}">
            <div class="card-content">
                <p class="pet-type">${pet.type}</p>
                <h3>${pet.name}</h3>
                <p class="date-added">AÑADIDO EL ${new Date().toLocaleDateString('es-ES')}</p>
                <div class="pet-meta">
                    <p><strong>Sexo:</strong> ${pet.sexo}</p>
                    <p><strong>Tamaño:</strong> ${pet.size}</p>
                    <p><strong>Edad:</strong> ${pet.age}</p>
                    <p><strong>Carácter:</strong> ${pet.character}</p>
                </div>
            </div>
            <div class="card-actions">
                <button class="favorite-btn" data-id="${pet._id}">
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="feather feather-heart"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path></svg>
                </button>
            </div>
        `;
        return petCard;
    };

    const createFavoritePetCard = (pet) => {
        const petCard = document.createElement('div');
        petCard.className = 'pet-card';
        petCard.innerHTML = `
            <img src="${pet.image}" alt="Foto de ${pet.name}">
            <div class="card-content">
                <p class="pet-type">${pet.type}</p>
                <h3>${pet.name}</h3>
                <div class="pet-meta">
                    <p><strong>Sexo:</strong> ${pet.sexo}</p>
                    <p><strong>Tamaño:</strong> ${pet.size}</p>
                    <p><strong>Edad:</strong> ${pet.age}</p>
                    <p><strong>Carácter:</strong> ${pet.character}</p>
                </div>
            </div>
            <div class="card-actions">
                <button class="adopt-btn" data-id="${pet._id}">📄 Solicitar Adopción</button>
            </div>
        `;
        return petCard;
    };

    let favorites = JSON.parse(localStorage.getItem('favorites')) || [];

    const updateFavorites = () => {
        favoritesGrid.innerHTML = '';
        if (favorites.length === 0) {
            noFavoritesMessage.style.display = 'block';
        } else {
            noFavoritesMessage.style.display = 'none';
            favorites.forEach(pet => {
                const petCard = createFavoritePetCard(pet);
                favoritesGrid.appendChild(petCard);
            });
        }
    };

    const fetchPets = async () => {
        try {
            const response = await fetch('/api/pets');
            const pets = await response.json();
            petGrid.innerHTML = '';
            pets.forEach(pet => {
                const card = createPetCard(pet);
                petGrid.appendChild(card);
            });
        } catch (error) {
            console.error('Error al cargar las mascotas:', error);
        }
    };

    const fetchAdoptions = async () => {
        try {
            const response = await fetch('/api/adoptions');
            const adoptions = await response.json();
            adoptionsGrid.innerHTML = '';
            if (adoptions.length === 0) {
                noAdoptionsMessage.style.display = 'block';
            } else {
                noAdoptionsMessage.style.display = 'none';
                adoptions.forEach(adoption => {
                    const card = document.createElement('div');
                    card.className = 'adoption-card';
                    card.innerHTML = `
                        <h3>${adoption.petName}</h3>
                        <p><strong>Adoptante:</strong> ${adoption.adopterName}</p>
                        <p><strong>Fecha:</strong> ${new Date(adoption.adoptionDate).toLocaleDateString()}</p>
                    `;
                    adoptionsGrid.appendChild(card);
                });
            }
        } catch (error) {
            console.error('Error al cargar las adopciones:', error);
        }
    };

    // Manejar clics en los botones de la galería
    petGrid.addEventListener('click', async (e) => {
        if (e.target.closest('.favorite-btn')) {
            const btn = e.target.closest('.favorite-btn');
            const petId = btn.dataset.id;
            try {
                const response = await fetch('/api/pets');
                const pets = await response.json();
                const petToAdd = pets.find(p => p._id === petId);
                if (petToAdd && !favorites.some(p => p._id === petId)) {
                    favorites.push(petToAdd);
                    localStorage.setItem('favorites', JSON.stringify(favorites));
                    alert('Mascota agregada a favoritos.');
                }
            } catch (error) {
                console.error('Error al agregar favorito:', error);
            }
        }
    });

    // Manejar clics en la lista de favoritos
    favoritesGrid.addEventListener('click', async (e) => {
        if (e.target.closest('.adopt-btn')) {
            const petId = e.target.closest('.adopt-btn').dataset.id;
            try {
                const response = await fetch('/api/pets');
                const pets = await response.json();
                const petToAdopt = pets.find(p => p._id === petId);
                if (petToAdopt) {
                    modalPetInfo.innerHTML = `
                        <img src="${petToAdopt.image}" alt="Foto de ${petToAdopt.name}">
                        <h3>${petToAdopt.name}</h3>
                        <p><strong>Tipo:</strong> ${petToAdopt.type}</p>
                        <p><strong>Sexo:</strong> ${petToAdopt.sexo}</p>
                        <p><strong>Tamaño:</strong> ${petToAdopt.size}</p>
                        <p><strong>Edad:</strong> ${petToAdopt.age}</p>
                        <p><strong>Carácter:</strong> ${petToAdopt.character}</p>
                    `;
                    modalAdoptBtn.dataset.id = petId;
                    adoptionModal.style.display = 'block';
                }
            } catch (error) {
                console.error('Error al abrir modal de adopción:', error);
            }
        }
    });

    // Lógica para el modal de adopción
    adoptionCloseBtn.addEventListener('click', () => {
        adoptionModal.style.display = 'none';
    });

    modalAdoptBtn.addEventListener('click', () => {
        const petId = modalAdoptBtn.dataset.id;
        document.getElementById('pet-id-input').value = petId;
        adoptionModal.style.display = 'none';
        showSection('adopcion');
    });

    // Lógica para el modal de agregar mascota
    addPetBtn.addEventListener('click', () => {
        addPetModal.style.display = 'block';
    });

    addPetCloseBtn.addEventListener('click', () => {
        addPetModal.style.display = 'none';
    });
    
    // Lógica del formulario de agregar mascota (ACTUALIZADO)
    addPetForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        const formData = new FormData(addPetForm);

        try {
            const response = await fetch('/api/pets', {
                method: 'POST',
                body: formData // Envia el FormData directamente, sin JSON
            });
            const result = await response.json();
            alert(result.message);
            addPetModal.style.display = 'none';
            addPetForm.reset();
            fetchPets(); // Recargar las mascotas
        } catch (error) {
            alert('Error al agregar la mascota.');
        }
    });

    // Lógica para el formulario de adopción
    const adoptionForm = document.getElementById('adoption-form');
    adoptionForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        const formData = new FormData(adoptionForm);
        const data = Object.fromEntries(formData.entries());

        try {
            const petId = data.petId;
            const response = await fetch('/api/adoptions', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(data)
            });
            const result = await response.json();
            alert(result.message);
            
            favorites = favorites.filter(p => p._id !== petId);
            localStorage.setItem('favorites', JSON.stringify(favorites));
            
            adoptionForm.reset();
            fetchPets();
            updateFavorites();
            fetchAdoptions();
            showSection('adopciones');
        } catch (error) {
            alert('Error al enviar la solicitud de adopción.');
        }
    });

    // Lógica para los comentarios
    const commentForm = document.getElementById('comment-form');
    const commentsList = document.getElementById('comments-list');

    const fetchComments = async () => {
        try {
            const response = await fetch('/api/comments');
            const comments = await response.json();
            commentsList.innerHTML = '';
            comments.forEach(comment => {
                const commentElement = document.createElement('div');
                commentElement.className = 'comment';
                commentElement.innerHTML = `
                    <h4>${comment.name}</h4>
                    <p>"${comment.message}"</p>
                    <small>${new Date(comment.createdAt).toLocaleDateString()}</small>
                `;
                commentsList.appendChild(commentElement);
            });
        } catch (error) {
            console.error('Error al cargar los comentarios:', error);
        }
    };

    commentForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        const formData = new FormData(commentForm);
        const data = Object.fromEntries(formData.entries());
        try {
            await fetch('/api/comments', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(data)
            });
            alert('¡Gracias por tu comentario!');
            commentForm.reset();
            fetchComments();
        } catch (error) {
            alert('Error al enviar el comentario.');
        }
    });

    // Iniciar la carga de datos
    fetchPets();
    fetchAdoptions();
    fetchComments();
    updateFavorites();
});