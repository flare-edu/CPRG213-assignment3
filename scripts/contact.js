// when the "submit-button" is clicked, the contents of the contact-page are replaced with a single <p> element that reads "Thank you for your message" in size 24 font.

// hint: you can change the style of an element by modifying the value of that element's .style.fontSize, or by updating its .classList.

function submit() {
    let doc = document.getElementById("contact-page");
    doc.innerHTML = "<p>Thank you for your message</p>";
    doc.style.fontSize = "24px";
    doc.style.textAlign = "center";
}
let btn = document.getElementById("submit-button");
btn.onclick = submit;