<template>
  <div class="container">
    <h1>Gestion des Utilisateurs</h1>

    <h2>Ajouter un Utilisateur</h2>
    <form @submit.prevent="handleCreate" class="create-form">
      <input type="text" placeholder="Nom" v-model="newUser.name" required />
      <input
        type="email"
        placeholder="Email"
        v-model="newUser.email"
        required
      />
      <input type="number" placeholder="Âge" v-model.number="newUser.age" />
      <button type="submit">Créer</button>
    </form>

    <hr />

    <h2>Liste des Utilisateurs</h2>
    <ul class="user-list">
      <p v-if="users.length === 0">Aucun utilisateur trouvé.</p>
      <li v-for="user in users" :key="user._id">
        <div v-if="editingId === user._id" class="edit-form-container">
          <form @submit.prevent="handleUpdate">
            <input v-model="currentEditUser.name" required />
            <input v-model="currentEditUser.email" type="email" required />
            <input v-model.number="currentEditUser.age" type="number" />
            <button type="submit">Sauvegarder</button>
            <button type="button" @click="editingId = null">Annuler</button>
          </form>
        </div>

        <div v-else class="user-info">
          <span>{{ user.name }} ({{ user.email }}) - {{ user.age }} ans</span>
          <div class="actions">
            <button @click="startEdit(user)">Modifier (U)</button>
            <button @click="handleDelete(user._id)" class="delete-btn">
              Supprimer (D)
            </button>
          </div>
        </div>
      </li>
    </ul>
  </div>
</template>

<script setup>
import { ref, onMounted } from "vue";

const API_URL = "http://localhost:3000/api/users";

// --- État des données (Ref) ---
const users = ref([]);
const newUser = ref({ name: "", email: "", age: "" });

// --- État de l'édition ---
const editingId = ref(null);
const currentEditUser = ref(null); // Utilisateur actuellement en cours d'édition

// ===================================
// R - READ (Lecture)
// ===================================
const fetchUsers = async () => {
  try {
    const response = await fetch(API_URL);
    if (!response.ok) throw new Error("Erreur de chargement");
    users.value = await response.json();
  } catch (error) {
    console.error("Erreur de lecture :", error);
  }
};

// Hook de cycle de vie : exécuté après le montage du composant
onMounted(() => {
  fetchUsers();
});

// ===================================
// C - CREATE (Création)
// ===================================
const handleCreate = async () => {
  try {
    const response = await fetch(API_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(newUser.value),
    });

    if (!response.ok) throw new Error("Erreur de création");

    const createdUser = await response.json();
    users.value.push(createdUser); // Ajout réactif à la liste

    // Réinitialiser le formulaire
    newUser.value = { name: "", email: "", age: "" };
  } catch (error) {
    console.error("Erreur de création :", error);
  }
};

// ===================================
// U - UPDATE (Mise à jour)
// ===================================
const startEdit = (user) => {
  // Initialise le formulaire d'édition
  editingId.value = user._id;
  // Crée une copie de l'utilisateur pour l'édition
  currentEditUser.value = { ...user };
};

const handleUpdate = async () => {
  const id = currentEditUser.value._id;
  try {
    const response = await fetch(`${API_URL}/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(currentEditUser.value),
    });

    if (!response.ok) throw new Error("Erreur de mise à jour");
    const updatedUser = await response.json();

    // Mettre à jour l'état local (recherche et remplacement)
    const index = users.value.findIndex((u) => u._id === id);
    if (index !== -1) {
      users.value[index] = updatedUser;
    }

    editingId.value = null; // Sortir du mode édition
    currentEditUser.value = null;
  } catch (error) {
    console.error("Erreur de mise à jour :", error);
  }
};

// ===================================
// D - DELETE (Suppression)
// ===================================
const handleDelete = async (id) => {
  try {
    const response = await fetch(`${API_URL}/${id}`, {
      method: "DELETE",
    });

    if (!response.ok) throw new Error("Erreur de suppression");

    // Filtrer pour retirer l'utilisateur supprimé de la liste réactive
    users.value = users.value.filter((u) => u._id !== id);
  } catch (error) {
    console.error("Erreur de suppression :", error);
  }
};
</script>

<style scoped>
.container {
  max-width: 800px;
  margin: 0 auto;
  padding: 20px;
  font-family: sans-serif;
}
h1,
h2 {
  color: #42b883; /* Couleur principale de Vue */
}
.create-form,
.edit-form-container form {
  display: flex;
  gap: 10px;
  margin-bottom: 20px;
  padding: 10px;
  border: 1px solid #ccc;
  border-radius: 5px;
}
input {
  padding: 8px;
  border: 1px solid #ddd;
  border-radius: 3px;
  flex-grow: 1;
}
button {
  padding: 8px 15px;
  border: none;
  border-radius: 3px;
  background-color: #42b883;
  color: white;
  cursor: pointer;
}
button:hover {
  background-color: #339c6b;
}

/* Liste des utilisateurs */
.user-list {
  list-style: none;
  padding: 0;
}
.user-list li {
  border-bottom: 1px solid #eee;
  padding: 10px 0;
}
.user-info {
  display: flex;
  justify-content: space-between;
  align-items: center;
}
.actions button {
  margin-left: 10px;
  background-color: #34495e;
}
.delete-btn {
  background-color: #e74c3c !important;
}
.delete-btn:hover {
  background-color: #c0392b !important;
}
</style>
