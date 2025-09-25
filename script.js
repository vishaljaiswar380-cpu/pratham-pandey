document.addEventListener('DOMContentLoaded', function() {
    const surpriseButton = document.getElementById('surpriseButton');
    const hiddenMessage = document.getElementById('hiddenMessage');

    surpriseButton.addEventListener('click', function() {
        hiddenMessage.classList.toggle('visible');
        if (hiddenMessage.classList.contains('visible')) {
            surpriseButton.textContent = "That's my promise!";
        } else {
            surpriseButton.textContent = "Click for a little extra magic!";
        }
    });
});