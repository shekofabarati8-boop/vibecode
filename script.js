document.addEventListener('DOMContentLoaded',function(){
  // Nav toggle for small screens
  const navToggle = document.getElementById('nav-toggle');
  const mainNav = document.getElementById('main-nav');
  navToggle && navToggle.addEventListener('click',()=>{
    mainNav.classList.toggle('open');
  });

  // Smooth scroll for internal links
  document.querySelectorAll('a[href^="#"]').forEach(a=>{
    a.addEventListener('click',function(e){
      const targetId = this.getAttribute('href').slice(1);
      const el = document.getElementById(targetId);
      if(el){
        e.preventDefault();
        el.scrollIntoView({behavior:'smooth',block:'start'});
        if(mainNav.classList.contains('open')) mainNav.classList.remove('open');
      }
    });
  });

  // Basic form validation (client-side simulated)
  const form = document.getElementById('contact-form');
  const success = document.getElementById('form-success');
  if(form){
    form.addEventListener('submit',function(e){
      e.preventDefault();
      const name = form.name.value.trim();
      const email = form.email.value.trim();
      const message = form.message.value.trim();
      if(!name || !email || !message){
        alert('لطفاً همه فیلدها را پر کنید.');
        return;
      }
      // شبیه‌سازی ارسال — فقط نمایش پیام موفقیت
      form.reset();
      success.hidden = false;
      setTimeout(()=> success.hidden = true,4000);
    });
  }
});
