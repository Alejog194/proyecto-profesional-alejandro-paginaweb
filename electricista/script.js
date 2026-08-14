// Script para manejo del formulario de contacto
document.addEventListener('DOMContentLoaded', function() {
    const formulario = document.querySelector('.formulario-contacto');
    
    if (formulario) {
        formulario.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Obtener valores del formulario
            const nombre = formulario.querySelector('input[type="text"]').value;
            const email = formulario.querySelector('input[type="email"]').value;
            const telefono = formulario.querySelector('input[type="tel"]').value;
            const servicio = formulario.querySelector('select').value;
            const mensaje = formulario.querySelector('textarea').value;
            
            // Validar que todos los campos estén completos
            if (nombre && email && telefono && servicio && mensaje) {
                // Aquí puedes integrar un servicio de email o guardar los datos
                alert('¡Gracias por tu solicitud, ' + nombre + '!\n\nNos pondremos en contacto pronto a través de:\n📧 ' + email + '\n📱 ' + telefono);
                
                // Limpiar formulario
                formulario.reset();
            } else {
                alert('Por favor completa todos los campos del formulario.');
            }
        });
    }
    
    // Suave desplazamiento para enlaces internos
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
});
