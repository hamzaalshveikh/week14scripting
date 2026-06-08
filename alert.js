alert("Hamza or Ertuğ?");

let choice = prompt("Which one do you choose?");

function names(parameter) {
    let txt = "";

    if (parameter === "Hamza") {
        for (let i = parameter.length; i >= 3; i--) {
            txt = "";
            for (let j = 0; j < i; j++) {
                txt += parameter.charAt(j);
            }
            alert(txt);
        }

        txt = "";
        for (let j = 1; j < 3; j++) {
            txt += parameter.charAt(j);
        }
        alert(txt);

        txt = parameter.charAt(2);
        alert(txt);

    } else if (parameter === "Ertuğ") {
        for (let i = 0; i < parameter.length; i++) {
            txt += parameter.charAt(i);
            alert(txt);
        }
    } else {
        alert("type a correct name");
    }
}

names(choice);
