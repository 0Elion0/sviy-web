const track = document.querySelector('.js-track');

document.querySelector('.js-next').addEventListener('click', () => {
    track.scrollBy({ left: track.clientWidth, behavior: 'smooth' });

});
 
document.querySelector('.js-prev').addEventListener('click', () => {
    track.scrollBy({left: -track.clientWidth, behavior: 'smooth' });
});

const items = track.querySelectorAll('.reviews__item');
const dotsBox = document.querySelector('.js-dots');

items.forEach((_, i) => {
    const dot = document.createElement('button');
    dot.className = 'reviews__dot';
    dot.setAttribute('aria-label', `Відгук ${i + 1}`);
    dot.addEventListener('click', () => {
        track.scrollTo({left: track.clientWidth * i, behavior: 'smooth'});
    });
    dotsBox.appendChild(dot);
});

const dots = dotsBox.querySelectorAll('.reviews__dot');

function updateDots() {
    const index = Math.round(track.scrollLeft / track.clientWidth);
    dots.forEach((dot, i) => dot.classList.toggle('active', i === index));
}

track.addEventListener('scroll', updateDots);
updateDots();

const weatherEl = document.querySelector('.js-weather');

async function loadWeather() {
    try {
        const url = 'https://api.open-meteo.com/v1/forecast?latitude=50.4547&longitude=30.5238&current=temperature_2m';
        const response = await fetch(url);
        if (!response.ok) throw new Error('Помилка запиту');
        const data = await response.json();
        weatherEl.textContent = `Зараз у Києві: ${Math.round(data.current.temperature_2m)} °C`;
    } catch (error) {
        weatherEl.textContent = '';
    }
}

loadWeather();

const burger = document.querySelector('.js-burger');
const menu = document.querySelector('#menu');

burger.addEventListener('click', () => {
    const isOpen = menu.classList.toggle('open');
    burger.classList.toggle('active', isOpen);
    burger.setAttribute('aria-expanded', isOpen);
});

menu.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
        menu.classList.remove('open');
        burger.classList.remove('active');
        burger.setAttribute('aria-expanded', 'false');
    });
});

const modal = document.querySelector('.js-modal');
const callForm = document.querySelector('.js-call-form');
const thanks = document.querySelector('.js-thanks');

document.querySelectorAll('.js-open-modal').forEach(btn => {
    btn.addEventListener('click', (e) => {
        e.preventDefault();
        callForm.hidden = false;
        thanks.hidden = true;
        modal.showModal();
    });
});

modal.querySelector('.js-close-modal').addEventListener('click', () => modal.close());

modal.addEventListener('click', (e) => {
    if (e.target === modal) modal.close();
});

callForm.querySelectorAll('input').forEach(input => {
    input.addEventListener('invalid', () => {
        if (input.validity.valueMissing) {
            input.setCustomValidity('Будь ласка, заповніть це поле');
        }
    });
    input.addEventListener('input', () => input.setCustomValidity(''));
});

callForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const digits = callForm.phone.value.replace(/\D/g, '');
    if (digits.length < 10) {
        callForm.phone.setCustomValidity('Введіть коректний номер телефону');
        callForm.phone.reportValidity();
        return;
    }
    
    callForm.reset();
    callForm.hidden = true;
    thanks.hidden = false;
});

const spySections = document.querySelectorAll('#top, main section[id]');
const spyLinks = document.querySelectorAll('#menu a');

const spy = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            spyLinks.forEach(link => {
                link.classList.toggle('active', link.getAttribute('href') === `#${entry.target.id}`);
            });
        }
    });
}, { rootMargin: '-40% 0px -55% 0px' });

spySections.forEach(section => spy.observe(section));