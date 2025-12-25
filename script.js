function toggleMenu() {
    const menu = document.querySelector(".menu-links");
    const icon = document.querySelector(".hamburger-icon");
    menu.classList.toggle("open");
    icon.classList.toggle("open");
  }
  
  function openProjectPreview(url) {
      window.open(url, '_blank');
  }
  
  document.addEventListener('DOMContentLoaded', function() {
      const projectPreviews = document.querySelectorAll('.project-preview');
      projectPreviews.forEach(preview => {
          preview.addEventListener('click', function() {
              const projectUrl = this.closest('.color-container')
                                   .querySelector('.btn-container .project-btn:last-child')
                                   .getAttribute('onclick')
                                   .match(/'([^']+)'/)[1];
              window.open(projectUrl, '_blank');
          });
      });
  });
  
  // Add scroll progress bar functionality
  window.addEventListener('scroll', () => {
      const winScroll = document.body.scrollTop || document.documentElement.scrollTop;
      const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
      const scrolled = (winScroll / height) * 100;
      const bar = document.querySelector(".scroll-progress");
      if (bar) {
        bar.style.width = scrolled + "%";
      }
  });
  
  // Dark mode toggle
  const themeToggle = document.getElementById('theme-toggle');
  
  if (themeToggle) {
      const themeIcon = themeToggle.querySelector('img');

      const setTheme = (isDark) => {
        document.body.classList.toggle('dark-mode', isDark);
        localStorage.setItem('darkMode', isDark);
        if (themeIcon) {
          themeIcon.src = isDark ? '/public/sun.png' : '/public/moon.png';
        }
      };

      themeToggle.addEventListener('click', () => {
        const nextIsDark = !document.body.classList.contains('dark-mode');
        setTheme(nextIsDark);
      });

      const saved = localStorage.getItem('darkMode') === 'true';
      setTheme(saved);
  }
  