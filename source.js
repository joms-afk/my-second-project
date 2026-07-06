const button = document.getElementById("btn");

button.addEventListener("click", function () {
    const name = document.getElementById("name").value;

    document.getElementById("result").innerHTML = "Hello "+ name;
});