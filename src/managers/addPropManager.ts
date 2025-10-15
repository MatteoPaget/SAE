console.log("addPropManager ON");

let propForm = document.getElementById("addPropForm") as HTMLFormElement | null;

let propMessage = document.getElementById("message") as HTMLParagraphElement | null;

if (propForm) {
    propForm.addEventListener("submit", function (event) {
        event.preventDefault();

        let nom = (document.getElementById("nom") as HTMLInputElement).value;
        let adresse = (document.getElementById("adresse") as HTMLInputElement).value;
        let loyer = (document.getElementById("loyer") as HTMLInputElement).value;
        let type = (document.getElementById("type") as HTMLSelectElement).value;

        if (!nom || !adresse || !loyer || !type) {
            if (propMessage) {
                propMessage.textContent = "Merci de remplir tous les champs.";
                propMessage.style.color = "red";
            }
            return;
        }

        if (propMessage) {
            propMessage.style.color = "green";
            propMessage.innerHTML = `
                Bien ajouté fictivement<br><br>
                <strong>Nom :</strong> ${nom} <br>
                <strong>Adresse :</strong> ${adresse} <br>
                <strong>Loyer :</strong> ${loyer} € <br>
                <strong>Type :</strong> ${type}
            `;
        }

        propForm!.reset();
    });
}
