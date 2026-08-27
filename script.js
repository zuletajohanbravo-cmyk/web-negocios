/* =========================================
   WEB-NEGOCIOS
   FUNCIONES PRINCIPALES
========================================= */


/* =========================================
   MENÚ PARA CELULARES
========================================= */

const botonMenu = document.querySelector(".boton-menu");
const menu = document.querySelector(".menu");

if (botonMenu && menu) {

    botonMenu.addEventListener("click", function () {

        menu.classList.toggle("menu-abierto");

        botonMenu.classList.toggle("activo");

    });


    /* Cerrar menú al pulsar un enlace */

    const enlacesMenu =
        menu.querySelectorAll("a");

    enlacesMenu.forEach(function (enlace) {

        enlace.addEventListener("click", function () {

            menu.classList.remove("menu-abierto");

            botonMenu.classList.remove("activo");

        });

    });

}


/* =========================================
   AÑO AUTOMÁTICO DEL FOOTER
========================================= */

const añoActual =
    new Date().getFullYear();

const footerAño =
    document.querySelector(".footer-bottom p");

if (footerAño) {

    footerAño.innerHTML =
        footerAño.innerHTML.replace(
            "2026",
            añoActual
        );

}


/* =========================================
   ANIMACIÓN SUAVE AL APARECER
========================================= */

const elementosAnimados =
    document.querySelectorAll(
        ".beneficio, .tarjeta, .nosotros-contenido, .nosotros-imagen, .llamada"
    );


const observador =
    new IntersectionObserver(

        function (entradas) {

            entradas.forEach(function (entrada) {

                if (entrada.isIntersecting) {

                    entrada.target.classList.add(
                        "visible"
                    );

                    observador.unobserve(
                        entrada.target
                    );

                }

            });

        },

        {
            threshold: 0.15
        }

    );


elementosAnimados.forEach(function (elemento) {

    elemento.classList.add("animar");

    observador.observe(elemento);

});


/* =========================================
   MENSAJE DE CONFIRMACIÓN
========================================= */

console.log(
    "Web-Negocios cargado correctamente."
);