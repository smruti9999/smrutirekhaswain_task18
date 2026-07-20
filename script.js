function greetUser() {
    let name = document.getElementById("name").value;
    document.getElementById("greeting").innerHTML = "Hello, " + name;
}

let colors = document.querySelectorAll(".box");
colors.forEach(function(box) {
    box.addEventListener("click" , function() {
        box.style.backgroundColor = box.innerHTML;

    });

});