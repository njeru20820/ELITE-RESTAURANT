        const form = document.querySelector("#enquiry form");
        const statusMsg = document.createElement("p");
        form.after(statusMsg);

        form.addEventListener("submit", function (event) {
            event.preventDefault();

            const name = document.getElementById("name").value.trim();
            statusMsg.style.color="seagreen"
            statusMsg.textContent = "Thank you, " + name + "! Your message has been received.";
            form.reset();
        }
        );
