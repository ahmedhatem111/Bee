(function(){
    /* ===== Loading Screen ===== */
    const loadingScreen = document.getElementById('loading-screen');
    window.addEventListener('load', () => {
      setTimeout(() => {
        loadingScreen.style.opacity = '0';
        setTimeout(()=> loadingScreen.style.display = 'none', 900);
      }, 1800);
    });
  
    /* ===== Reveal on Scroll (IntersectionObserver) ===== */
    const reveals = Array.from(document.querySelectorAll('.reveal'));
    if (!('IntersectionObserver' in window)) {
      reveals.forEach(el => el.classList.add('visible'));
    } else {
      const options = { root: null, rootMargin: '0px 0px -8% 0px', threshold: 0 };
      const io = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            const el = entry.target;
            const delay = parseInt(el.getAttribute('data-delay') || '0', 10);
            const safeDelay = Math.min(Math.max(delay, 0), 2000);
            setTimeout(()=> el.classList.add('visible'), safeDelay);
            observer.unobserve(el);
          }
        });
      }, options);
      reveals.forEach(el => io.observe(el));
    }
  
    /* ===== نظام التقييم الديناميكي ===== */
    function initializeRatings() {
      const ratingElements = document.querySelectorAll('.stars');
      
      ratingElements.forEach(stars => {
        const rating = parseFloat(stars.getAttribute('data-rating'));
        const percentage = (rating / 5) * 100;
        stars.style.setProperty('--rating-width', `${percentage}%`);
      });
    }
  
    /* ===== FAQ Accordion ===== */
    function initializeFAQ() {
      document.querySelectorAll('.faq-question').forEach(btn => {
        btn.addEventListener('click', () => {
          const faqItem = btn.parentElement;
          const isActive = faqItem.classList.contains('active');
          
          // إغلاق جميع العناصر الأخرى
          document.querySelectorAll('.faq-item').forEach(item => {
            item.classList.remove('active');
          });
          
          // فتح العنصر الحالي إذا لم يكن مفتوحاً
          if (!isActive) {
            faqItem.classList.add('active');
          }
        });
      });
  
      // إغلاق FAQ عند النقر خارجها
      document.addEventListener('click', (e) => {
        if (!e.target.closest('.faq-item')) {
          document.querySelectorAll('.faq-item').forEach(item => {
            item.classList.remove('active');
          });
        }
      });
    }
  
    /* ===== Contact Form ===== */
    function initializeContactForm() {
      const contactForm = document.getElementById('contactForm');
      if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
          e.preventDefault();
          const name = document.getElementById('name').value.trim();
          const phone = document.getElementById('phone').value.trim();
          const email = document.getElementById('email').value.trim();
          const msg = document.getElementById('message').value.trim();
          const status = document.getElementById('contactStatus');
          
          if (!name || !phone || !msg) {
            if (status) status.textContent = 'الرجاء ملء جميع الحقول الإلزامية.';
            return;
          }
          
          if (status) status.textContent = 'جاري إرسال رسالتك...';
          
          // محاكاة إرسال النموذج
          setTimeout(() => { 
            if (status) {
              status.textContent = 'تم استلام رسالتك بنجاح! سنرد عليك خلال 24 ساعة.';
              status.style.color = 'var(--leaf)';
            } 
            contactForm.reset(); 
          }, 1500);
        });
      }
    }
  
    /* ===== addToCart demo ===== */
    window.addToCart = function(name, price){
      // إنشاء إشعار جميل بدلاً من alert
      const notification = document.createElement('div');
      notification.style.cssText = `
        position: fixed;
        top: 20px;
        left: 20px;
        background: var(--honey);
        color: white;
        padding: 15px 20px;
        border-radius: 10px;
        box-shadow: 0 5px 15px rgba(0,0,0,0.2);
        z-index: 1000;
        font-weight: bold;
        transform: translateX(-100%);
        transition: transform 0.3s ease;
      `;
      notification.textContent = `✅ ${name} أضيفت إلى السلة - ${price} ج.م`;
      document.body.appendChild(notification);
      
      // إظهار الإشعار
      setTimeout(() => {
        notification.style.transform = 'translateX(0)';
      }, 100);
      
      // إخفاء الإشعار بعد 3 ثوان
      setTimeout(() => {
        notification.style.transform = 'translateX(-100%)';
        setTimeout(() => {
          document.body.removeChild(notification);
        }, 300);
      }, 3000);
    };
  
    /* ===== معالجة أزرار البانر ===== */
    function initializeBannerButtons() {
      document.querySelectorAll('.banner-btn').forEach(btn => {
        btn.addEventListener('click', function() {
          const bannerText = this.closest('.banner-content').querySelector('h3').textContent;
          
          if (bannerText.includes('عروض خاصة')) {
            document.getElementById('offers').scrollIntoView({behavior: 'smooth'});
          } else if (bannerText.includes('جودة لا تضاهى')) {
            // يمكن توجيه المستخدم لقصة العلامة التجارية
            showNotification('ستتم إضافة صفحة قصة العلامة التجارية قريباً!', 'info');
          }
        });
      });
    }
  
    /* ===== وظيفة مساعدة للإشعارات ===== */
    function showNotification(message, type = 'info') {
      const notification = document.createElement('div');
      const bgColor = type === 'info' ? 'var(--honey)' : 'var(--leaf)';
      
      notification.style.cssText = `
        position: fixed;
        top: 20px;
        left: 20px;
        background: ${bgColor};
        color: white;
        padding: 15px 20px;
        border-radius: 10px;
        box-shadow: 0 5px 15px rgba(0,0,0,0.2);
        z-index: 1000;
        font-weight: bold;
        transform: translateX(-100%);
        transition: transform 0.3s ease;
      `;
      notification.textContent = message;
      document.body.appendChild(notification);
      
      setTimeout(() => {
        notification.style.transform = 'translateX(0)';
      }, 100);
      
      setTimeout(() => {
        notification.style.transform = 'translateX(-100%)';
        setTimeout(() => {
          document.body.removeChild(notification);
        }, 300);
      }, 3000);
    }
  
    /* ===== Smooth scroll fallback ===== */
    function initializeSmoothScroll() {
      document.querySelectorAll('a[href^="#"]').forEach(a => {
        a.addEventListener('click', function(e) {
          const target = document.querySelector(this.getAttribute('href'));
          if (target) { 
            e.preventDefault(); 
            target.scrollIntoView({behavior: 'smooth'}); 
          }
        });
      });
    }
  
    /* ===== تكرار العناصر تلقائياً لضمان الاستمرارية ===== */
    function initializeInfiniteTicker() {
      const tickerContainer = document.querySelector('.ticker-container');
      if (!tickerContainer) {
        console.log('Ticker container not found');
        return;
      }
      
      // التحقق إذا كان الشريط يحتوي بالفعل على محتوى
      if (tickerContainer.children.length === 0) {
        console.log('Ticker container is empty');
        return;
      }
      
      // حفظ العناصر الأصلية
      const originalItems = tickerContainer.innerHTML;
      
      // تكرار العناصر 3 مرات لضمان الاستمرارية
      tickerContainer.innerHTML = originalItems + originalItems + originalItems;
      
      console.log('Infinite ticker initialized - Continuous scrolling guaranteed');
    }
  
    /* ===== تهيئة جميع المكونات عند تحميل الصفحة ===== */
    document.addEventListener('DOMContentLoaded', function() {
      initializeRatings();
      initializeFAQ();
      initializeContactForm();
      initializeBannerButtons();
      initializeSmoothScroll();
      initializeInfiniteTicker(); // إضافة استدعاء الدالة هنا
      
      // تأخير تهيئة testimonials لضمان تحميل DOM بالكامل
      setTimeout(() => {
        if (typeof initTestimonialsSlider === 'function') {
          initTestimonialsSlider();
        }
      }, 100);
    });
  
  })();