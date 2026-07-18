// 1. 3D envelope reveal sequence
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

// 2. RSVP Overlay Form Control Modal Handlers
function toggleModal(show) {
    const modal = document.getElementById('rsvp-modal');
    if (show) {
        modal.classList.remove('hidden');
        setTimeout(() => {
            modal.classList.remove('opacity-0');
        }, 10);
    } else {
        modal.classList.add('opacity-0');
        setTimeout(() => {
            modal.classList.add('hidden');
        }, 300);
    }
}

// 3. Client Form Submission Handler
function handleFormSubmit(e) {
    e.preventDefault();
    alert("Thank you! Your RSVP response for Becky & Milton's wedding celebration has been recorded successfully.");
    toggleModal(false);
}

// 4. Targeted Live Countdown Engine Clock (Target Event: Sept 27, 2026)
const weddingDate = new Date('September 27, 2026 10:00:00').getTime();

const timerInterval = setInterval(function() {
    const now = new Date().getTime();
    const distance = weddingDate - now;

    // Standard structural mathematical conversion operations
    const days = Math.floor(distance / (1000 * 60 * 60 * 24));
    const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((distance % (1000 * 60)) / 1000);

    // Apply exact values into UI components with string pad wrappers
    document.getElementById('days').innerText = String(days).padStart(2, '0');
    document.getElementById('hours').innerText = String(hours).padStart(2, '0');
    document.getElementById('minutes').innerText = String(minutes).padStart(2, '0');
    document.getElementById('seconds').innerText = String(seconds).padStart(2, '0');

    // Terminate interval logic cleanly loop if target date passes
    if (distance < 0) {
        clearInterval(timerInterval);
        document.getElementById('days').innerText = "00";
        document.getElementById('hours').innerText = "00";
        document.getElementById('minutes').innerText = "00";
        document.getElementById('seconds').innerText = "00";
    }
}, 1000);