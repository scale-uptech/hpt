const menuToggle = document.getElementById('menuToggle');
const menuClose = document.getElementById('menuClose');
const mobileMenu = document.getElementById('mobileMenu');
const mobileMenuPanel = document.getElementById('mobileMenuPanel');
const mobileMenuOverlay = document.getElementById('mobileMenuOverlay');
const siteHeader = document.getElementById('siteHeader');
const bookingForm = document.getElementById('bookingForm');
const formMessage = document.getElementById('formMessage');
const fadeItems = document.querySelectorAll('.fade-scroll');
const testimonialTrack = document.getElementById('testimonialTrack');
const toastMessage = document.getElementById('toastMessage');
let testimonialIndex = 0;

const openMobileMenu = () => {
  if (!mobileMenu || !mobileMenuPanel) return;
  mobileMenu.classList.remove('hidden');
  mobileMenu.classList.add('open');
  document.body.classList.add('overflow-hidden');
  // Hide WhatsApp button when menu opens
  const whatsappButton = document.getElementById('whatsappButton');
  if (whatsappButton) whatsappButton.classList.add('hidden');
};

const closeMobileMenu = () => {
  if (!mobileMenu || !mobileMenuPanel) return;
  mobileMenu.classList.remove('open');
  // Show WhatsApp button when menu closes
  const whatsappButton = document.getElementById('whatsappButton');
  if (whatsappButton) whatsappButton.classList.remove('hidden');
  setTimeout(() => {
    mobileMenu.classList.add('hidden');
  }, 300);
  document.body.classList.remove('overflow-hidden');
};

if (menuToggle && mobileMenu) {
  menuToggle.addEventListener('click', openMobileMenu);
}

if (menuClose) {
  menuClose.addEventListener('click', closeMobileMenu);
}

if (mobileMenuOverlay) {
  mobileMenuOverlay.addEventListener('click', closeMobileMenu);
}

// Close mobile menu when clicking on navigation links
const mobileMenuLinks = document.querySelectorAll('#mobileMenuPanel a');
mobileMenuLinks.forEach(link => {
  link.addEventListener('click', closeMobileMenu);
});

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.18 }
);

fadeItems.forEach((el) => observer.observe(el));

if (siteHeader) {
  const refreshHeader = () => {
    if (window.innerWidth >= 768) {
      if (window.scrollY > 24) {
        siteHeader.classList.add('scrolled');
      } else {
        siteHeader.classList.remove('scrolled');
      }
    } else {
      siteHeader.classList.remove('scrolled');
    }
  };
  window.addEventListener('scroll', refreshHeader);
  window.addEventListener('resize', refreshHeader);
  window.addEventListener('load', refreshHeader);
}

const scrollLinks = document.querySelectorAll('a[href^="#"]');
scrollLinks.forEach((link) => {
  link.addEventListener('click', (event) => {
    const target = document.querySelector(link.getAttribute('href'));
    if (target) {
      event.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      closeMobileMenu();
    }
  });
});

const showFormMessage = (text) => {
  if (!formMessage) return;
  formMessage.textContent = text;
  setTimeout(() => {
    formMessage.textContent = '';
  }, 5000);
};

const showToast = (message) => {
  if (!toastMessage) return;
  toastMessage.textContent = message;
  toastMessage.classList.remove('hidden');
  setTimeout(() => {
    toastMessage.classList.add('hidden');
  }, 5000);
};

if (bookingForm) {
  const bookingSteps = bookingForm.querySelectorAll('.booking-step');
  const nextStepButton = document.getElementById('nextStep');
  const prevStepButton = document.getElementById('prevStep');
  const submitButton = document.getElementById('submitBooking');
  const stepPills = bookingForm.querySelectorAll('.step-pill');
  const reviewName = bookingForm.querySelector('.review-name');
  const reviewPhone = bookingForm.querySelector('.review-phone');
  const reviewEmail = bookingForm.querySelector('.review-email');
  const reviewLocation = bookingForm.querySelector('.review-location');
  const reviewService = bookingForm.querySelector('.review-service');
  const reviewDate = bookingForm.querySelector('.review-date');
  let currentStep = 1;

  const dateInput = bookingForm.date;
  const setDateConstraints = () => {
    if (!dateInput) return;
    const today = new Date();
    const maxDate = new Date(today);
    maxDate.setDate(today.getDate() + 60);
    dateInput.min = today.toISOString().split('T')[0];
    dateInput.max = maxDate.toISOString().split('T')[0];
  };

  const clearFieldError = (field) => {
    const error = bookingForm.querySelector(`[data-error-for="${field.name}"]`);
    if (error) {
      error.textContent = '';
      error.classList.add('hidden');
    }
    field.classList.remove('border-rose-500', 'ring-rose-200');
  };

  const showFieldError = (field, message) => {
    const error = bookingForm.querySelector(`[data-error-for="${field.name}"]`);
    if (error) {
      error.textContent = message;
      error.classList.remove('hidden');
    }
    field.classList.add('border-rose-500', 'ring-2', 'ring-rose-200');
  };

  const validateEmail = (value) => /^[\w.%+-]+@[\w.-]+\.[A-Za-z]{2,}$/.test(value);
  const validatePhone = (value) => /^\+?[0-9 ]{7,20}$/.test(value);

  const validateStep = (step) => {
    let valid = true;

    if (step === 1) {
      ['fullName', 'phone', 'email'].forEach((name) => {
        const field = bookingForm[name];
        clearFieldError(field);
      });
      const fullName = bookingForm.fullName.value.trim();
      const phone = bookingForm.phone.value.trim();
      const email = bookingForm.email.value.trim();

      if (!fullName) {
        showFieldError(bookingForm.fullName, 'Please enter your name.');
        valid = false;
      }
      if (!phone || !validatePhone(phone)) {
        showFieldError(bookingForm.phone, 'Please enter a valid phone number.');
        valid = false;
      }
      if (!email || !validateEmail(email)) {
        showFieldError(bookingForm.email, 'Please enter a valid email address.');
        valid = false;
      }
    }

    if (step === 2) {
      ['location', 'serviceType', 'message'].forEach((name) => {
        const field = bookingForm[name];
        clearFieldError(field);
      });
      if (!bookingForm.location.value) {
        showFieldError(bookingForm.location, 'Select where the service will be delivered.');
        valid = false;
      }
      if (!bookingForm.serviceType.value) {
        showFieldError(bookingForm.serviceType, 'Select the service you need.');
        valid = false;
      }
      if (bookingForm.message.value.trim().length > 250) {
        showFieldError(bookingForm.message, 'Please keep the message under 250 characters.');
        valid = false;
      }
    }

    if (step === 3) {
      const field = bookingForm.date;
      clearFieldError(field);
      const dateValue = field.value;
      if (!dateValue) {
        showFieldError(field, 'Choose a preferred date.');
        valid = false;
      } else if (dateValue < field.min || dateValue > field.max) {
        showFieldError(field, 'Please select a date within the next 60 days.');
        valid = false;
      }
    }

    return valid;
  };

  const updateReview = () => {
    if (reviewName) reviewName.textContent = bookingForm.fullName.value.trim() || '—';
    if (reviewPhone) reviewPhone.textContent = bookingForm.phone.value.trim() || '—';
    if (reviewEmail) reviewEmail.textContent = bookingForm.email.value.trim() || '—';
    if (reviewLocation) reviewLocation.textContent = bookingForm.location.value || '—';
    if (reviewService) reviewService.textContent = bookingForm.serviceType.value || '—';
    if (reviewDate) reviewDate.textContent = bookingForm.date.value || '—';
  };

  const showStep = (step) => {
    currentStep = step;
    bookingSteps.forEach((panel) => {
      panel.classList.toggle('hidden', Number(panel.dataset.step) !== step);
    });
    stepPills.forEach((pill, index) => {
      pill.classList.toggle('bg-brand', index + 1 === step);
      pill.classList.toggle('text-white', index + 1 === step);
      pill.classList.toggle('bg-slate-200', index + 1 !== step);
      pill.classList.toggle('text-slate-600', index + 1 !== step);
    });
    prevStepButton.classList.toggle('hidden', step === 1);
    nextStepButton.classList.toggle('hidden', step === 3);
    submitButton.classList.toggle('hidden', step !== 3);
    if (step === 3) updateReview();
  };

  if (nextStepButton) {
    nextStepButton.addEventListener('click', () => {
      if (!validateStep(currentStep)) return;
      showStep(currentStep + 1);
    });
  }

  if (prevStepButton) {
    prevStepButton.addEventListener('click', () => {
      showStep(Math.max(1, currentStep - 1));
    });
  }

  bookingForm.addEventListener('input', (event) => {
    if (event.target && event.target.name) {
      clearFieldError(event.target);
    }
    if (currentStep === 3) updateReview();
  });

  bookingForm.addEventListener('submit', (event) => {
    event.preventDefault();
    if (!validateStep(currentStep)) return;
    showFormMessage('Booking request sent successfully. We will contact you shortly.');
    showToast('Your request has been received. We will reach out soon.');
    bookingForm.reset();
    showStep(1);
    closeMobileMenu();
  });

  setDateConstraints();
  showStep(1);
}

if (testimonialTrack) {
  const moveTestimonials = () => {
    testimonialIndex = (testimonialIndex + 1) % testimonialTrack.children.length;
    testimonialTrack.style.transform = `translateX(-${testimonialIndex * 100}%)`;
  };
  setInterval(moveTestimonials, 6000);
}

// Location autocomplete initialization with Nairobi sub-counties
(() => {
  const nairobiSubCounties = [
    "Dagoretti North",
    "Dagoretti South",
    "Embakasi Central",
    "Embakasi East",
    "Embakasi North",
    "Embakasi South",
    "Embakasi West",
    "Kamukunji",
    "Kasarani",
    "Kibra",
    "Lang'ata",
    "Makadara",
    "Mathare",
    "Roysambu",
    "Ruaraka",
    "Starehe",
    "Westlands"
  ];

  const searchInput = document.getElementById('locationInput');
  const hiddenValueInput = document.getElementById('location');
  const dropdownPanel = document.getElementById('locationDropdown');
  const itemsContainer = document.getElementById('dropdownItemsContainer');

  if (!searchInput || !hiddenValueInput || !dropdownPanel || !itemsContainer) return;

  function renderSuggestions(filteredList) {
    itemsContainer.innerHTML = '';
    
    if (filteredList.length === 0) {
      const emptyState = document.createElement('div');
      emptyState.className = "px-6 py-3 text-xs text-slate-400 font-medium italic";
      emptyState.innerText = "No sub-counties found matching query";
      itemsContainer.appendChild(emptyState);
      return;
    }

    filteredList.forEach(county => {
      const optionButton = document.createElement('button');
      optionButton.type = 'button';
      optionButton.className = "w-full text-left px-6 py-2.5 text-xs font-medium text-slate-700 hover:bg-slate-50 hover:text-brand transition-colors duration-150 flex items-center justify-between";
      optionButton.innerHTML = `
        <span>${county}</span>
        <span class="text-slate-400">Nairobi County</span>
      `;
      
      optionButton.addEventListener('mousedown', (e) => {
        e.preventDefault();
        selectItem(county);
      });
      
      itemsContainer.appendChild(optionButton);
    });
  }

  function selectItem(value) {
    searchInput.value = value;
    hiddenValueInput.value = value;
    dropdownPanel.classList.add('hidden');
    searchInput.classList.remove('border-rose-400', 'bg-rose-50/50');
    const errP = document.getElementById('error-location');
    if (errP) errP.classList.add('hidden');
  }

  searchInput.addEventListener('input', (e) => {
    const query = e.target.value.trim().toLowerCase();
    hiddenValueInput.value = '';
    
    const matches = nairobiSubCounties.filter(county => 
      county.toLowerCase().includes(query)
    );
    
    renderSuggestions(matches);
    dropdownPanel.classList.remove('hidden');
  });

  searchInput.addEventListener('focus', () => {
    const query = searchInput.value.trim().toLowerCase();
    const matches = query 
      ? nairobiSubCounties.filter(county => county.toLowerCase().includes(query))
      : nairobiSubCounties;
      
    renderSuggestions(matches);
    dropdownPanel.classList.remove('hidden');
  });

  searchInput.addEventListener('blur', () => {
    setTimeout(() => {
      if (!nairobiSubCounties.includes(searchInput.value)) {
        searchInput.value = '';
        hiddenValueInput.value = '';
      }
      dropdownPanel.classList.add('hidden');
    }, 200);
  });
})();
