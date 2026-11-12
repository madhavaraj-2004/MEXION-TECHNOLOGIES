(function () {
    "use strict";
    var form = document.getElementById("contactForm"),
        status = document.getElementById("formStatus"),
        submit = form && form.querySelector('button[type="submit"]');
    if (!form || !status || !submit) return;
    var qs = new URLSearchParams(location.search).get("service"),
        sel = document.getElementById("service");
    if (qs && sel && sel.querySelector('option[value="' + qs + '"]'))
        sel.value = qs;
    function show(type, message) {
        status.textContent = "";
        var alert = document.createElement("div");
        alert.className = "alert alert-" + type + " mb-0";
        alert.textContent = message;
        status.appendChild(alert);
        status.scrollIntoView({ block: "nearest" });
    }
    function setSending(isSending) {
        submit.disabled = isSending;
        submit.setAttribute("aria-busy", String(isSending));
        submit.textContent = isSending ? "Sending..." : "Send enquiry";
    }
    form.addEventListener("submit", function (e) {
        e.preventDefault();
        status.textContent = "";
        if (!form.checkValidity()) {
            form.classList.add("was-validated");
            var bad = form.querySelector(":invalid");
            if (bad) bad.focus();
            show("danger", "Please fix the highlighted fields and try again.");
            return;
        }
        form.classList.add("was-validated");
        if (form.elements._honey.value) {
            show("danger", "Your enquiry could not be submitted.");
            return;
        }
        form.elements._replyto.value = form.elements.email.value;
        setSending(true);
        fetch(form.action, {
            method: "POST",
            body: new FormData(form),
            headers: { Accept: "application/json" },
        })
            .then(function (response) {
                if (!response.ok) throw new Error("Form submission failed");
                return response.json();
            })
            .then(function (result) {
                if (!result.success)
                    throw new Error(result.message || "Form submission failed");
                show(
                    "success",
                    "Thank you. Your enquiry has been sent successfully.",
                );
                form.reset();
                form.classList.remove("was-validated");
            })
            .catch(function () {
                show(
                    "danger",
                    "Your enquiry could not be sent. Please try again or contact us by phone, WhatsApp or email.",
                );
            })
            .finally(function () {
                setSending(false);
            });
    });
    form.addEventListener("input", function () {
        if (form.classList.contains("was-validated") && form.checkValidity())
            status.textContent = "";
    });
})();
