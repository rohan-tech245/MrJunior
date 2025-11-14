/* Basic interactive behaviors: mobile nav, smooth scroll, contact form, dynamic year
   Replace placeholders in index.html:
   - LiveCounts iframe src: replace CHANNEL_ID
   - YouTube embed VIDEO_ID_X
   - Subscribe button URL (anchor href) -> your real channel link
*/

document.addEventListener('DOMContentLoaded', () => {
  // Elements
  const navToggle = document.getElementById('navToggle');
  const mainNav = document.getElementById('mainNav');
  const navLinks = document.querySelectorAll('.nav-link');
  const yearEl = document.getElementById('year');
  const contactForm = document.getElementById('contactForm');
  const contactMsg = document.getElementById('contactMsg');
  const subsFake = document.getElementById('subsFake');

  // Set year
  yearEl.textContent = new Date().getFullYear();

  // Mobile nav toggle
  navToggle.addEventListener('click', () => {
    if (mainNav.style.display === 'flex' || mainNav.style.display === '') {
      mainNav.style.display = 'none';
    } else {
      mainNav.style.display = 'flex';
      mainNav.style.flexDirection = 'column';
      mainNav.style.gap = '0.6rem';
    }
  });

  // Smooth scroll
  navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      const id = link.getAttribute('href').slice(1);
      const el = document.getElementById(id);
      if (el) {
        const top = el.getBoundingClientRect().top + window.scrollY - 72;
        window.scrollTo({ top, behavior: 'smooth' });
      }
      // close nav on mobile
      if (window.innerWidth <= 640) mainNav.style.display = 'none';
    });
  });

  // Contact form (fake submit, saves to localStorage)
  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('cname').value.trim();
    const email = document.getElementById('cemail').value.trim();
    const msg = document.getElementById('cmessage').value.trim();
    if (!name || !email || !msg) {
      contactMsg.textContent = 'Please complete all fields.';
      contactMsg.style.color = '#f87171';
      return;
    }
    // Save message to localStorage (simple demo)
    const key = 'rnp_contact_messages';
    const messages = JSON.parse(localStorage.getItem(key) || '[]');
    messages.push({ name, email, msg, time: new Date().toISOString() });
    localStorage.setItem(key, JSON.stringify(messages));

    contactMsg.textContent = 'Thanks! Message saved. I will contact you soon.';
    contactMsg.style.color = '#34d399';
    contactForm.reset();

    setTimeout(() => { contactMsg.textContent = ''; }, 5000);
  });

  // A small visual hack to show live subs area with placeholder until user replaces real widget
  subsFake.textContent = 'Live';
  // Optionally: animate number from 400 -> 500 as fake demo, remove in production
  let n = 700;
  const f = setInterval(() => {
    n += Math.floor(Math.random()*3);
    subsFake.textContent = n + 'K+';
    if (n > 789) clearInterval(f);
  }, 900);

  // Accessibility: close nav when clicking outside on mobile
  document.addEventListener('click', (e) => {
    if (window.innerWidth <= 640 && !mainNav.contains(e.target) && !navToggle.contains(e.target)) {
      mainNav.style.display = 'none';
    }
  });

});

const subscribeBtn = document.getElementById('subscribeBtn');

subscribeBtn.addEventListener('click', () => {
  window.open('https://www.instagram.com/ig_mrjunior/', '_blank');
  
  // Optional: Button press animation
  subscribeBtn.innerText = "Followed ";
  subscribeBtn.disabled = true;
  subscribeBtn.style.background = '#555';
});


const subscribeBton = document.getElementById('subscribeBton');

subscribeBton.addEventListener('click', () => {
  window.open('https://www.youtube.com/@MrJuniorOfficial', '_blank');
  
  // Optional: Button press animation
  subscribeBton.innerText = "Subscribed ";
  subscribeBton.disabled = true;
  subscribeBton.style.background = '#555';
});
document.querySelectorAll('.download-btn').forEach(btn => {
    btn.addEventListener('click', () => {
        btn.innerText = "Downloading...";
        setTimeout(() => {
            btn.innerHTML = '<i class="fa fa-download"></i> Download';
        }, 2000);
    });
});
