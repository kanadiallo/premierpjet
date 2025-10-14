/ Script pour afficher un message de confirmation lors de la soumission du formulaire

document.getElementById('booking-form').addEventListener('submit', function(e) {
    e.preventDefault(); // Empêche le rechargement de la page

    // Affiche le message de confirmation
    document.getElementById('confirmation-message').classList.remove('hidden');

    // Réinitialise le formulaire
    this.reset();
})