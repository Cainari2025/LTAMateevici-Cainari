//initializam elementele din galerie sa fie clickabile pe site
new SimpleLightbox({elements: ".galerie-container a"});

new SimpleLightbox({elements: ".orar-imagini a"});

AOS.init({ once: true });

emailjs.init("5s9HLTMJI0rh_8uOz");

function mobileMenu() {
    var x = document.getElementById("navbar");

    if (x.className === "") {
        x.className = "mobile";
    } else {
        x.className = "";
    }
}

function send() {

    if (document.getElementById("formular").checkValidity() == false) {
        document.getElementById("formular").reportValidity();
        return;
    }

    var date = {
        nume: document.getElementById("nume").value,
        email: document.getElementById("email").value,
        mesaj: document.getElementById("mesaj").value
    };

    emailjs.send("service_a8r6vk5", "template_xvwhhtb", date)
        .then(function (raspuns) {
            alert("Mesajul a fost transmis.")
            document.getElementById("formular").reset();
        }, function (error) {
            alert("Eroare la trimitere. Contactați programatorul.")
        })

}