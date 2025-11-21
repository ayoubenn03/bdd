<template>
  <header>
    <div class="wrapper"></div>
  </header>

  <main>
    <UserCRUD />
  </main>
</template>

<script setup>
import UserCRUD from "./components/UserCrud.vue";
// si vous avez mis le fichier directement dans le dossier src/ et non src/components/
</script>

<style scoped>
/* Styles généraux pour l'en-tête et le corps de la page */
header {
  line-height: 1.5;
  text-align: center;
  padding: 20px;
}

main {
  padding: 20px;
}

/* Styles pour les écrans plus grands */
@media (min-width: 1024px) {
  header {
    display: flex;
    place-items: center;
    padding-right: calc(var(--section-gap) / 2);
  }
}
</style>
