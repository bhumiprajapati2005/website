(() => {
  const header = document.getElementById('site-header');
  const productBtn = document.getElementById('product-menu-btn');
  const productMenu = document.getElementById('product-menu');
  const mobileToggle = document.getElementById('mobile-toggle');
  const mobileMenu = document.getElementById('mobile-menu');

  // Header elevation on scroll
  const onScroll = () => {
    header.classList.toggle('is-scrolled', window.scrollY > 12);
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // Desktop Product dropdown
  const setDropdownOpen = (open) => {
    if (!productBtn || !productMenu) return;
    productBtn.setAttribute('aria-expanded', String(open));
    productMenu.hidden = !open;
  };

  productBtn?.addEventListener('click', (event) => {
    event.stopPropagation();
    const isOpen = productBtn.getAttribute('aria-expanded') === 'true';
    setDropdownOpen(!isOpen);
  });

  productMenu?.addEventListener('click', (event) => {
    if (event.target.closest('a')) setDropdownOpen(false);
  });

  document.addEventListener('click', (event) => {
    if (!productBtn?.contains(event.target) && !productMenu?.contains(event.target)) {
      setDropdownOpen(false);
    }
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
      setDropdownOpen(false);
      if (mobileToggle?.getAttribute('aria-expanded') === 'true') {
        mobileToggle.setAttribute('aria-expanded', 'false');
        mobileMenu.hidden = true;
      }
    }
  });

  // Mobile navigation drawer
  mobileToggle?.addEventListener('click', () => {
    const isOpen = mobileToggle.getAttribute('aria-expanded') === 'true';
    mobileToggle.setAttribute('aria-expanded', String(!isOpen));
    mobileMenu.hidden = isOpen;
  });

  mobileMenu?.addEventListener('click', (event) => {
    if (event.target.closest('a, [data-open-modal]')) {
      mobileToggle.setAttribute('aria-expanded', 'false');
      mobileMenu.hidden = true;
    }
  });

  // Native <dialog> modals with backdrop light-dismiss
  document.querySelectorAll('[data-open-modal]').forEach((trigger) => {
    trigger.addEventListener('click', () => {
      const dialog = document.getElementById(trigger.dataset.openModal);
      if (!dialog) return;
      const feedback = dialog.querySelector('.form-feedback');
      if (feedback) feedback.textContent = '';
      dialog.showModal();
    });
  });

  document.querySelectorAll('dialog.auth-dialog').forEach((dialog) => {
    dialog.querySelectorAll('[data-close-modal]').forEach((btn) => {
      btn.addEventListener('click', () => dialog.close());
    });

    dialog.addEventListener('click', (event) => {
      if (event.target === dialog) {
        dialog.close();
      }
    });

    const form = dialog.querySelector('form');
    const feedback = dialog.querySelector('.form-feedback');
    form?.addEventListener('submit', (event) => {
      event.preventDefault();
      if (!form.checkValidity()) {
        form.reportValidity();
        return;
      }
      if (feedback) {
        feedback.textContent =
          dialog.id === 'signup-dialog'
            ? 'Welcome to Fintech! Check your email to finish setup.'
            : 'Signed in! Redirecting to your dashboard…';
      }
      form.reset();
      window.setTimeout(() => dialog.close(), 1200);
    });
  });

  // Feature 02: Interactive transfer widget
  const transferForm = document.getElementById('transfer-form');
  const avatarBtns = transferForm?.querySelectorAll('.avatar-btn');
  const amountInput = document.getElementById('transfer-amount');
  const transferStatus = document.getElementById('transfer-status');
  let selectedRecipient = 'Jordan Miller';

  avatarBtns?.forEach((btn) => {
    btn.addEventListener('click', () => {
      avatarBtns.forEach((b) => {
        b.classList.remove('is-selected');
        b.setAttribute('aria-checked', 'false');
      });
      btn.classList.add('is-selected');
      btn.setAttribute('aria-checked', 'true');
      selectedRecipient = btn.dataset.recipient || 'Recipient';
      if (transferStatus) transferStatus.textContent = '';
    });
  });

  transferForm?.addEventListener('submit', (event) => {
    event.preventDefault();
    const raw = (amountInput?.value || '').replace(/[^\d]/g, '');
    const numeric = Number(raw);
    if (!numeric || numeric <= 0) {
      if (transferStatus) transferStatus.textContent = 'Enter a valid amount to send.';
      amountInput?.focus();
      return;
    }
    const formatted = numeric.toLocaleString('en-US');
    if (amountInput) amountInput.value = formatted;
    if (transferStatus) {
      transferStatus.textContent = `Sent $${formatted}.00 to ${selectedRecipient}.`;
    }
  });

  // Customer Stories Carousel
  const reviews = [
    {
      quote:
        '“Fintech finally gives me a full picture of my money without making finance feel complicated.”',
      name: 'Ava Richardson',
      role: 'Creative director',
      initials: 'AR',
    },
    {
      quote:
        '“The weekly insights changed how I plan my cash flow. It feels like having a finance team in my pocket.”',
      name: 'Marcus Lin',
      role: 'Small business owner',
      initials: 'ML',
    },
    {
      quote:
        '“Beautiful, fast, and genuinely useful. I check my dashboard every morning before I start the day.”',
      name: 'Priya Patel',
      role: 'Product lead',
      initials: 'PP',
    },
  ];

  let activeIndex = 1;
  const activeCard = document.getElementById('review-active');
  const activeQuote = document.getElementById('active-quote');
  const activeName = document.getElementById('active-name');
  const activeRole = document.getElementById('active-role');
  const activeInitials = document.getElementById('active-initials');
  const prevQuote = document.getElementById('prev-quote');
  const nextQuote = document.getElementById('next-quote');

  const renderReviews = (animate = false) => {
    const prevIdx = (activeIndex - 1 + reviews.length) % reviews.length;
    const nextIdx = (activeIndex + 1) % reviews.length;

    const applyContent = () => {
      activeQuote.textContent = reviews[activeIndex].quote;
      activeName.textContent = reviews[activeIndex].name;
      activeRole.textContent = reviews[activeIndex].role;
      activeInitials.textContent = reviews[activeIndex].initials;
      prevQuote.textContent = reviews[prevIdx].quote;
      nextQuote.textContent = reviews[nextIdx].quote;
    };

    if (!animate) {
      applyContent();
      return;
    }

    activeCard.classList.add('is-transitioning');
    window.setTimeout(() => {
      applyContent();
      activeCard.classList.remove('is-transitioning');
    }, 180);
  };

  document.getElementById('prev-review')?.addEventListener('click', () => {
    activeIndex = (activeIndex - 1 + reviews.length) % reviews.length;
    renderReviews(true);
  });

  document.getElementById('next-review')?.addEventListener('click', () => {
    activeIndex = (activeIndex + 1) % reviews.length;
    renderReviews(true);
  });

  renderReviews(false);
})();
