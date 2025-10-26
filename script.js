// 4. Funcionalidades: Scroll suave entre secciones
document.addEventListener('DOMContentLoaded', () => {
    // Inicializa el Scroll Spy de Bootstrap para navegación activa
    const scrollSpy = new bootstrap.ScrollSpy(document.body, {
        target: '#mainNav',
        offset: 72 // Ajusta según la altura de tu navbar
    });

    // Añade evento de scroll suave a los enlaces del menú
    document.querySelectorAll('a.nav-link[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            document.querySelector(targetId).scrollIntoView({
                behavior: 'smooth'
            });
        });
    });

    // 4. Funcionalidades: Validación de email en formulario
    const contactForm = document.getElementById('contactForm');
    const emailInput = document.getElementById('email');
    const emailFeedback = document.getElementById('email-feedback');
    const nameInput = document.getElementById('name');
    const messageInput = document.getElementById('message');
    const successModal = new bootstrap.Modal(document.getElementById('successModal'));

    // Patrón de expresión regular simple para validación de email
    const emailPattern = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

    // Función de validación de Email
    function validateEmail() {
        if (!emailInput.value) {
            emailInput.classList.remove('is-valid');
            emailInput.classList.add('is-invalid');
            emailFeedback.textContent = 'El email es requerido.';
            return false;
        } else if (!emailPattern.test(emailInput.value)) {
            emailInput.classList.remove('is-valid');
            emailInput.classList.add('is-invalid');
            emailFeedback.textContent = 'Por favor, introduce un email válido (ejemplo@dominio.com).';
            return false;
        } else {
            emailInput.classList.remove('is-invalid');
            emailInput.classList.add('is-valid');
            return true;
        }
    }

    // Validación al perder el foco (blur) en el campo de email
    emailInput.addEventListener('blur', validateEmail);

    // 2. Sección Contacto: Formulario con validación (nombre, email, mensaje)
    // Manejo del envío del formulario (Simulacro de Envío de Correo)
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Ejecutar validación para todos los campos requeridos
        let isFormValid = true;

        if (!nameInput.value) {
            nameInput.classList.add('is-invalid');
            isFormValid = false;
        } else {
            nameInput.classList.remove('is-invalid');
        }

        if (!messageInput.value) {
            messageInput.classList.add('is-invalid');
            isFormValid = false;
        } else {
            messageInput.classList.remove('is-invalid');
        }

        const isEmailValid = validateEmail();
        if (!isEmailValid) {
            isFormValid = false;
        }
        
        // Si la validación pasa
        if (isFormValid) {
            // SIMULACRO DE ENVÍO Y LLAMADA A CORREO
            
            // 2. Sección Contacto: Que funcione llamando el correo para poder enviarlo
            // Intentar abrir el cliente de correo para el envío real
            const subject = encodeURIComponent(`Consulta de ${nameInput.value}`);
            const body = encodeURIComponent(messageInput.value);
            const mailtoLink = `mailto:contacto@mascotasfelices.com?subject=${subject}&body=${body}`;
            
            // Abrir el enlace 'mailto:'
            const mailWindow = window.open(mailtoLink, '_blank');

            // 2. Sección Contacto: Ventana Modal Confirmacion Simulacro de Envio
            // Que detecte cuando se abre el navegador u la aplicacion de correo, y salga la ventana modal.
            // Es IMPOSIBLE detectar con certeza si un cliente de correo (app externa) se abrió/usó.
            // Se SIMULA la confirmación mostrando el modal DESPUÉS de intentar abrir el enlace mailto.
            
            // Pequeño retardo para dar tiempo a que el SO/navegador intente abrir el mailto
            setTimeout(() => {
                successModal.show(); // Mostrar el modal de confirmación simulada
                contactForm.reset(); // Limpiar el formulario
                // Remover clases de validación para un nuevo intento limpio
                nameInput.classList.remove('is-valid', 'is-invalid');
                emailInput.classList.remove('is-valid', 'is-invalid');
                messageInput.classList.remove('is-valid', 'is-invalid');

                // Si la ventana del mailto no se abrió (null o closed inmediatamente), se asume que el usuario
                // tendrá que copiar el contenido o usar un cliente de correo. El modal confirma la INTENCIÓN.
            }, 500);
        }
    });

    // 2. Estructura Obligatoria: Menú fijo
    // Reduce el padding de la navbar al hacer scroll (efecto visual)
    const navbar = document.getElementById('mainNav');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 100) {
            navbar.style.paddingTop = '0.5rem';
            navbar.style.paddingBottom = '0.5rem';
        } else {
            navbar.style.paddingTop = '1rem';
            navbar.style.paddingBottom = '1rem';
        }
    });
});