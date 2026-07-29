let envelopeOpened = false;

function triggerEnvelopeExplosion() {
    if (envelopeOpened) return;

    envelopeOpened = true;

    const seal = document.getElementById('seal-layer');
    const letterCard = document.getElementById('letter-card');
    const container = document.getElementById('envelope-container');
    const stage = document.getElementById('envelope-stage');
    const sealButton = document.getElementById('seal-button');

    sealButton.classList.add('seal-press');
    setTimeout(() => sealButton.classList.remove('seal-press'), 180);

    seal.style.opacity = '0';
    seal.style.pointerEvents = 'none';
    seal.style.transform = 'translateY(20px) scale(0.86)';

    requestAnimationFrame(() => {
        stage.classList.add('is-open');
        letterCard.style.opacity = '1';
        letterCard.style.transform = 'translateY(0) scale(1)';
    });

    setTimeout(() => {
        container.style.opacity = '0';
        setTimeout(() => {
            container.classList.add('hidden');
        }, 700);
    }, 1400);
}

function toggleModal(show) {
    const modal = document.getElementById('rsvp-modal');
    document.body.classList.toggle('modal-open', show);

    if (show) {
        modal.classList.remove('hidden');
        requestAnimationFrame(() => modal.classList.remove('opacity-0'));
    } else {
        modal.classList.add('opacity-0');
        setTimeout(() => modal.classList.add('hidden'), 300);
    }
}

function handleFormSubmit(e) {
    e.preventDefault();
    const form = e.target;
    const name = form.querySelector('input[type="text"]').value.trim();
    const message = name ? `Thank you, ${name}! Your RSVP has been received.` : 'Thank you! Your RSVP has been received.';
    alert(message);
    toggleModal(false);
    form.reset();
}

const weddingDate = new Date('September 27, 2026 10:00:00').getTime();
const timerInterval = setInterval(() => {
    const now = new Date().getTime();
    const distance = weddingDate - now;

    const days = Math.floor(distance / (1000 * 60 * 60 * 24));
    const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((distance % (1000 * 60)) / 1000);

    document.getElementById('days').innerText = String(days).padStart(2, '0');
    document.getElementById('hours').innerText = String(hours).padStart(2, '0');
    document.getElementById('minutes').innerText = String(minutes).padStart(2, '0');
    document.getElementById('seconds').innerText = String(seconds).padStart(2, '0');

    if (distance < 0) {
        clearInterval(timerInterval);
        document.getElementById('days').innerText = '00';
        document.getElementById('hours').innerText = '00';
        document.getElementById('minutes').innerText = '00';
        document.getElementById('seconds').innerText = '00';
    }
}, 1000);

const revealItems = Array.from(document.querySelectorAll('.reveal'));
const storyDots = Array.from(document.querySelectorAll('.story-dot'));

const revealOnScroll = () => {
    const triggerBottom = window.innerHeight * 0.88;

    revealItems.forEach((item, index) => {
        const itemTop = item.getBoundingClientRect().top;
        if (itemTop < triggerBottom) {
            item.classList.add('is-visible');
            if (storyDots[index]) {
                storyDots[index].classList.add('active');
            }
        }
    });
};

window.addEventListener('scroll', revealOnScroll, { passive: true });
window.addEventListener('load', revealOnScroll);

document.getElementById('enter-story')?.addEventListener('click', () => {
    window.scrollTo({ top: window.innerHeight, behavior: 'smooth' });
});