
    (function () {
        emailjs.init({
            publicKey: "Brul5V7v92-EgxLYm",
        });
        })();


window.onload = function () {
    const spinner = document.querySelector('.spinner');
    const botonFormulario = document.querySelector('.boton-formulario__enviar');
    spinner.style.display = "none";
    document.getElementById('contact-form').addEventListener('submit', function (event) {
        event.preventDefault();
        spinner.style.display = "block";
        botonFormulario.style.display = "none";
        // these IDs from the previous steps
        emailjs.sendForm('service_1e483li', 'template_mmfgdrj', this)
            .then(() => {
                console.log('SUCCESS!');
            }, (error) => {
                console.log('FAILED...', error);
            }).finally(() => {
                spinner.style.display = "none";
                botonFormulario.style.display = "block";

            });
    });
}

