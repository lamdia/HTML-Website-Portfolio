/* CONTACT FORM SUBMISSION */

document.getElementById("dataSubmit").onclick = function(){
    document.getElementById("nameForm").reset();
    document.getElementById("confirmSent").textContent = "Contact details submitted!";
};

/* LIGHT/DARK MODE BUTTON */

document.getElementById("modeButton").onclick = function(){
    if(document.body.style.backgroundColor === "grey"){
        document.body.style.backgroundColor = "white";
    } else {
        document.body.style.backgroundColor = "grey";
    }
};