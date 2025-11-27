const chatIcon = document.getElementById('chat-icon');
const chatBox = document.getElementById('chat-box');

chatIcon.addEventListener('click', () => {
    chatBox.classList.toggle('visible');
});

document.addEventListener('click', (event) => {
    const isClickInside = chatBox.contains(event.target) || chatIcon.contains(event.target);
    
    if (!isClickInside) {
        chatBox.classList.remove('visible');
    }
});