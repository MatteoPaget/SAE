console.log("authentificationManager ON");

let authForm = document.getElementById("addPropForm") as HTMLFormElement | null;

let authMessage = document.getElementById("message") as HTMLParagraphElement | null;

if (authForm) {
    authForm.addEventListener("submit", function (event) {
        event.preventDefault();

        let mail = (document.getElementById("mail") as HTMLInputElement).value;
        let pass = (document.getElementById("pass") as HTMLInputElement).value;

        if (!mail || !pass) {
            if (authMessage) {
                authMessage.textContent = "Merci de remplir tous les champs.";
                authMessage.style.color = "red";
            }
            return;
        }

        if (authMessage) {
            authMessage.style.color = "green";
            authMessage.innerHTML = `
                Vous etes connecté<br><br>
                <strong>mail :</strong> ${mail} <br>
                <strong>pass :</strong> ${pass} <br>
            `;
        }

        authForm!.reset();
    });
}