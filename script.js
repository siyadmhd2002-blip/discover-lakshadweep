// ===== DISCOVER LAKSHADWEEP - MAIN SCRIPT =====

document.addEventListener('DOMContentLoaded', () => {

  // ===== ACCOMMODATION DATA =====
  const accommodations = {
    'Agatti & Kalpitty 3N/4D': [
      { name: 'Standard Homestay', price: '₹32,000' },
      { name: 'Deluxe Homestay', price: '₹35,000' },
      { name: 'Beachside Homestay', price: '₹40,000' },
      { name: 'Seagate / Whitesand or Similar', price: '₹44,000' },
      { name: 'Seaview Resort / Eastern Breeze', price: '₹47,000' },
      { name: 'Coral Line / Laksha Bay Resort', price: '₹53,000' },
      { name: 'Horizon Nest / Sandbank / Sandcastle / White Pearl', price: '₹54,000' },
      { name: 'Seashells Beach Resort / LBR Resort', price: '₹65,000' },
      { name: 'Laccadives Beach Resort', price: '₹94,000' }
    ],
    'Agatti & Kavaratti 4N/5D': [
      { name: 'Budget Comfort', price: '₹64,000' },
      { name: 'Value Beach', price: '₹72,000' },
      { name: 'Resort Experience', price: '₹82,000' },
      { name: 'Premium Island', price: '₹92,000' },
      { name: 'Ultra Premium Island', price: '₹1,35,000' }
    ]
  };

  // ===== NAVBAR SCROLL EFFECT =====
  const navbar = document.getElementById('navbar');
  const navLinks = document.getElementById('navLinks');
  const navToggle = document.getElementById('navToggle');

  window.addEventListener('scroll', () => {
    if (window.scrollY > 60) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
    updateActiveNav();
  });

  // ===== MOBILE NAV TOGGLE =====
  navToggle.addEventListener('click', () => {
    navLinks.classList.toggle('open');
    const spans = navToggle.querySelectorAll('span');
    if (navLinks.classList.contains('open')) {
      spans[0].style.transform = 'rotate(45deg) translate(5px, 5px)';
      spans[1].style.opacity = '0';
      spans[2].style.transform = 'rotate(-45deg) translate(5px, -5px)';
    } else {
      spans[0].style.transform = '';
      spans[1].style.opacity = '';
      spans[2].style.transform = '';
    }
  });

  // Close mobile nav on link click
  document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('open');
      const spans = navToggle.querySelectorAll('span');
      spans[0].style.transform = '';
      spans[1].style.opacity = '';
      spans[2].style.transform = '';
    });
  });

  // ===== ACTIVE NAV LINK =====
  function updateActiveNav() {
    const sections = document.querySelectorAll('section[id]');
    const scrollPos = window.scrollY + 120;

    sections.forEach(section => {
      const top = section.offsetTop;
      const height = section.offsetHeight;
      const id = section.getAttribute('id');

      if (scrollPos >= top && scrollPos < top + height) {
        document.querySelectorAll('.nav-links a').forEach(a => {
          a.classList.remove('active');
          if (a.getAttribute('href') === `#${id}`) {
            a.classList.add('active');
          }
        });
      }
    });
  }

  // ===== SMOOTH SCROLL =====
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      e.preventDefault();
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        const offsetTop = target.offsetTop - 80;
        window.scrollTo({ top: offsetTop, behavior: 'smooth' });
      }
    });
  });

  // ===== SCROLL REVEAL ANIMATION =====
  const reveals = document.querySelectorAll('.reveal');
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

  reveals.forEach(el => revealObserver.observe(el));

  // ===== BOOKING FORM LOGIC =====
  const packageSelect = document.getElementById('packageSelect');
  const accommodationSelect = document.getElementById('accommodation');
  const priceDisplay = document.getElementById('priceDisplay');
  const bookingForm = document.getElementById('bookingForm');
  const checkinInput = document.getElementById('checkin');

  // Set minimum date to today
  const today = new Date().toISOString().split('T')[0];
  checkinInput.setAttribute('min', today);

  // Update accommodation options based on package selection
  packageSelect.addEventListener('change', () => {
    const pkg = packageSelect.value;
    accommodationSelect.innerHTML = '<option value="">Choose accommodation...</option>';
    priceDisplay.value = '';

    if (pkg && accommodations[pkg]) {
      accommodations[pkg].forEach(acc => {
        const option = document.createElement('option');
        option.value = acc.name;
        option.textContent = `${acc.name} — ${acc.price}`;
        accommodationSelect.appendChild(option);
      });
    }
  });

  // Update price display based on accommodation selection
  accommodationSelect.addEventListener('change', () => {
    const pkg = packageSelect.value;
    const accName = accommodationSelect.value;

    if (pkg && accName && accommodations[pkg]) {
      const acc = accommodations[pkg].find(a => a.name === accName);
      if (acc) {
        priceDisplay.value = acc.price;
      }
    } else {
      priceDisplay.value = '';
    }
  });

  // ===== "BOOK NOW" BUTTONS IN PRICING TABLE =====
  document.querySelectorAll('.book-now-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const pkgName = btn.dataset.pkg;
      const roomName = btn.dataset.room;
      const price = btn.dataset.price;

      // Scroll to booking form
      const bookingSection = document.getElementById('booking');
      const offsetTop = bookingSection.offsetTop - 80;
      window.scrollTo({ top: offsetTop, behavior: 'smooth' });

      // Pre-fill the form
      setTimeout(() => {
        // Set package
        packageSelect.value = pkgName;
        packageSelect.dispatchEvent(new Event('change'));

        // Set accommodation after options load
        setTimeout(() => {
          const options = accommodationSelect.querySelectorAll('option');
          for (let opt of options) {
            if (opt.value === roomName || opt.value.includes(roomName.split(' /')[0])) {
              accommodationSelect.value = opt.value;
              break;
            }
          }
          accommodationSelect.dispatchEvent(new Event('change'));

          // Set price directly
          priceDisplay.value = price;
        }, 100);

        // Show toast
        showToast(`✨ ${roomName} selected — Fill in your details below!`);
      }, 600);
    });
  });

  // ===== FORM SUBMISSION =====
  bookingForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const fullName = document.getElementById('fullName').value.trim();
    const phone = document.getElementById('phone').value.trim();
    const email = document.getElementById('email').value.trim();
    const guests = document.getElementById('guests').value;
    const pkg = packageSelect.value;
    const accommodation = accommodationSelect.value;
    const checkin = checkinInput.value;
    const message = document.getElementById('message').value.trim();
    const price = priceDisplay.value;

    // Validate
    if (!fullName || !phone || !email || !pkg || !accommodation || !checkin) {
      showToast('⚠️ Please fill in all required fields');
      return;
    }

    // Build WhatsApp message
    const whatsappMsg = encodeURIComponent(
      `🌴 *New Booking Enquiry*\n\n` +
      `👤 *Name:* ${fullName}\n` +
      `📞 *Phone:* ${phone}\n` +
      `📧 *Email:* ${email}\n` +
      `👥 *Guests:* ${guests}\n` +
      `📦 *Package:* ${pkg}\n` +
      `🏨 *Accommodation:* ${accommodation}\n` +
      `💰 *Price:* ${price}\n` +
      `📅 *Travel Date:* ${checkin}\n` +
      `💬 *Message:* ${message || 'No special requests'}\n\n` +
      `Sent from Discover Lakshadweep Website`
    );

    // Open WhatsApp with pre-filled message
    window.open(`https://wa.me/919497849842?text=${whatsappMsg}`, '_blank');

    // Show success modal
    showModal();

    // Reset form
    bookingForm.reset();
    priceDisplay.value = '';
    accommodationSelect.innerHTML = '<option value="">Choose accommodation...</option>';
  });

  // ===== MODAL =====
  const modal = document.getElementById('successModal');
  const modalCloseBtn = document.getElementById('modalCloseBtn');

  function showModal() {
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
  }

  function hideModal() {
    modal.classList.remove('active');
    document.body.style.overflow = '';
  }

  modalCloseBtn.addEventListener('click', hideModal);
  modal.addEventListener('click', (e) => {
    if (e.target === modal) hideModal();
  });

  // ===== TOAST NOTIFICATION =====
  const toast = document.getElementById('toast');
  let toastTimeout;

  function showToast(message) {
    clearTimeout(toastTimeout);
    toast.textContent = message;
    toast.classList.add('show');
    toastTimeout = setTimeout(() => {
      toast.classList.remove('show');
    }, 3500);
  }

  // ===== NEWSLETTER FORM =====
  const newsletterForm = document.querySelector('.footer-newsletter-form');
  if (newsletterForm) {
    newsletterForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const emailInput = newsletterForm.querySelector('input');
      if (emailInput.value.trim()) {
        showToast('✅ Thank you for subscribing!');
        emailInput.value = '';
      }
    });

    const subscribeBtn = newsletterForm.querySelector('button');
    subscribeBtn.addEventListener('click', (e) => {
      e.preventDefault();
      const emailInput = newsletterForm.querySelector('input');
      if (emailInput.value.trim()) {
        showToast('✅ Thank you for subscribing!');
        emailInput.value = '';
      } else {
        showToast('⚠️ Please enter your email');
      }
    });
  }

  // ===== PARALLAX EFFECT ON HERO =====
  const heroBg = document.querySelector('.hero-bg img');
  window.addEventListener('scroll', () => {
    if (window.scrollY < window.innerHeight) {
      const parallax = window.scrollY * 0.3;
      heroBg.style.transform = `translateY(${parallax}px) scale(1.08)`;
    }
  });

  // ===== COUNTER ANIMATION FOR PRICE AMOUNTS =====
  const priceElements = document.querySelectorAll('.price-amount');
  const priceObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
        priceObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.3 });

  priceElements.forEach((el, i) => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(10px)';
    el.style.transition = `opacity 0.5s ease ${i * 0.05}s, transform 0.5s ease ${i * 0.05}s`;
    priceObserver.observe(el);
  });

  // ===== KEYBOARD NAVIGATION =====
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      hideModal();
      navLinks.classList.remove('open');
    }
  });

});
