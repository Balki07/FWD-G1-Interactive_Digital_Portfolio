document.addEventListener('DOMContentLoaded', () => {

    const typingTextElement = document.querySelector('.typing-text');
    const textToType = "Hey there! I'm R.BALAGANESH"; 
    let charIndex = 0;
    function type() {
        if (charIndex < textToType.length) {
            typingTextElement.textContent += textToType.charAt(charIndex);
            charIndex++;
            setTimeout(type, 100);
        }
    }
    type();
    const sections = document.querySelectorAll('section.section');
    const navLinks = document.querySelectorAll('.navbar a');
    window.addEventListener('scroll', () => {
        let current = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const offset = 200; 
            if (pageYOffset >= sectionTop - offset) {
                current = section.getAttribute('id');
            }
        });
        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href').includes(current)) {
                link.classList.add('active');
            }
        });
    });
});