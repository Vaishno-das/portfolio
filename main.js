document.addEventListener('DOMContentLoaded',()=>{
  const nav=document.getElementById('nav');
  const toggle=document.getElementById('navToggle');
  toggle.addEventListener('click',()=>nav.classList.toggle('show'));

  document.getElementById('year').textContent=new Date().getFullYear();

  // smooth scroll for internal links
  document.querySelectorAll('a[href^="#"]').forEach(a=>{
    a.addEventListener('click',e=>{
      const href=a.getAttribute('href');
      if(href.length>1){
        e.preventDefault();
        document.querySelector(href).scrollIntoView({behavior:'smooth'});
        if(nav.classList.contains('show'))nav.classList.remove('show');
      }
    })
  });

  // contact form -> build mailto and open default mail client
  const form=document.getElementById('contactForm');
  form.addEventListener('submit',e=>{
    e.preventDefault();
    const name=form.name.value.trim();
    const email=form.email.value.trim();
    const message=form.message.value.trim();
    const subject=encodeURIComponent(`Portfolio message from ${name}`);
    const body=encodeURIComponent(`${message}\n\n— ${name} (${email})`);
    window.location.href=`mailto:vaishno9646@gmail.com?subject=${subject}&body=${body}`;
  });
  
  // Initialize AOS (Animate On Scroll)
  if(window.AOS){
    AOS.init({
      duration: 700,
      easing: 'ease-out-cubic',
      once: false,
      mirror: true
    });
  }
});
