
  
  // Carousel functionality
        let currentSlide = 0;
        const slides = document.querySelectorAll('.carousel-slide');
        const indicators = document.querySelectorAll('.carousel-indicator');
        const totalSlides = slides.length;

        function updateCarousel() {
            const carousel = document.getElementById('heroCarousel');
            carousel.style.transform = `translateX(-${currentSlide * 100}%)`;
            
            indicators.forEach((indicator, index) => {
                if (index === currentSlide) {
                    indicator.classList.add('bg-white');
                    indicator.classList.remove('bg-opacity-50');
                } else {
                    indicator.classList.remove('bg-white');
                    indicator.classList.add('bg-opacity-50');
                }
            });
        }

        function nextSlide() {
            currentSlide = (currentSlide + 1) % totalSlides;
            updateCarousel();
        }

        function previousSlide() {
            currentSlide = (currentSlide - 1 + totalSlides) % totalSlides;
            updateCarousel();
        }

        function goToSlide(index) {
            currentSlide = index;
            updateCarousel();
        }

        // Auto-advance carousel
        setInterval(nextSlide, 5000);

        // Initialize carousel
        updateCarousel();

        // Smooth scrolling
        function scrollToSection(sectionId) {
            document.getElementById(sectionId).scrollIntoView({
                behavior: 'smooth'
            });
        }

        // Service selection
        function selectService(serviceName, price) {
            document.getElementById('serviceType').value = `${serviceName} - R$ ${price.toFixed(2)}`;
            scrollToSection('contact');
        }

        // WhatsApp integration
        function openWhatsApp() {
            const phoneNumber = "5571982894414"; // Replace with actual number
            const message = "Olá! Gostaria de saber mais sobre os serviços da TechCell.";
            const url = `https://wa.me/${71982894414}?text=${encodeURIComponent(message)}`;
            window.open(url, '_blank', 'noopener,noreferrer');
        }

        function openInstagram() {
            const url = "https://instagram.com/tech-celulares"; // Replace with actual Instagram
            window.open(url, '_blank', 'noopener,noreferrer');
        }

        // Form submission
        document.getElementById('quoteForm').addEventListener('submit', function(e) {
            e.preventDefault();
            
            const name = document.getElementById('customerName').value;
            const phone = document.getElementById('customerPhone').value;
            const brand = document.getElementById('phoneBrand').value;
            const model = document.getElementById('phoneModel').value;
            const service = document.getElementById('serviceType').value;
            const description = document.getElementById('problemDescription').value;
            
            if (!name || !phone || !brand || !model || !service) {
                alert('Por favor, preencha todos os campos obrigatórios.');
                return;
            }
            
            const message = `*Solicitação de Orçamento - TechCell*\n\n` +
                          `*Nome:* ${name}\n` +
                          `*Telefone:* ${phone}\n` +
                          `*Marca:* ${brand}\n` +
                          `*Modelo:* ${model}\n` +
                          `*Serviço:* ${service}\n` +
                          `*Descrição:* ${description || 'Não informado'}\n\n` +
                          `Aguardo retorno com o orçamento. Obrigado!`;
            
            const phoneNumber = "5571982894414"; // Replace with actual number
            const url = `https://wa.me/${5571982894414}?text=${encodeURIComponent(message)}`;
            window.open(url, '_blank', 'noopener,noreferrer');
        });

        // Scroll animations
        function animateOnScroll() {
            const elements = document.querySelectorAll('.animate-fadeInUp, .animate-slideIn');
            
            elements.forEach(element => {
                const elementTop = element.getBoundingClientRect().top;
                const elementVisible = 150;
                
                if (elementTop < window.innerHeight - elementVisible) {
                    element.style.opacity = '1';
                    element.style.transform = 'translateY(0)';
                }
            });
        }

        // Initialize scroll animations
        window.addEventListener('scroll', animateOnScroll);
        animateOnScroll(); // Run once on load

        // Mobile menu functionality
        function toggleMobileMenu() {
            const mobileMenu = document.getElementById('mobileMenu');
            const menuBtn = document.getElementById('mobileMenuBtn');
            const icon = menuBtn.querySelector('i');
            
            if (mobileMenu.classList.contains('hidden')) {
                mobileMenu.classList.remove('hidden');
                icon.classList.remove('fa-bars');
                icon.classList.add('fa-times');
            } else {
                mobileMenu.classList.add('hidden');
                icon.classList.remove('fa-times');
                icon.classList.add('fa-bars');
            }
        }
        
        function closeMobileMenu() {
            const mobileMenu = document.getElementById('mobileMenu');
            const menuBtn = document.getElementById('mobileMenuBtn');
            const icon = menuBtn.querySelector('i');
            
            mobileMenu.classList.add('hidden');
            icon.classList.remove('fa-times');
            icon.classList.add('fa-bars');
        }

   

        function enviarWhatsApp(produto, preco) {
            const numeroWhatsApp = "5571982894414"; // Substitua pelo seu número
            const mensagem = `Olá! Tenho interesse no produto: ${produto} - ${preco}. Poderia me dar mais informações?`;
            const url = `https://wa.me/${71982894414}?text=${encodeURIComponent(mensagem)}`;
            window.open(url, '_blank', 'noopener,noreferrer');
        }
        
        // Add event listener to mobile menu button
        document.getElementById('mobileMenuBtn').addEventListener('click', toggleMobileMenu);

(function(){function c(){var b=a.contentDocument||a.contentWindow.document;if(b){var d=b.createElement('script');d.innerHTML="window.__CF$cv$params={r:'9880414551951ab7',t:'MTc1OTM2Njc0NC4wMDAwMDA='};var a=document.createElement('script');a.nonce='';a.src='/cdn-cgi/challenge-platform/scripts/jsd/main.js';document.getElementsByTagName('head')[0].appendChild(a);";b.getElementsByTagName('head')[0].appendChild(d)}}if(document.body){var a=document.createElement('iframe');a.height=1;a.width=1;a.style.position='absolute';a.style.top=0;a.style.left=0;a.style.border='none';a.style.visibility='hidden';document.body.appendChild(a);if('loading'!==document.readyState)c();else if(window.addEventListener)document.addEventListener('DOMContentLoaded',c);else{var e=document.onreadystatechange||function(){};document.onreadystatechange=function(b){e(b);'loading'!==document.readyState&&(document.onreadystatechange=e,c())}}}})();