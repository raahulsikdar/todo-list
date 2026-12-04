
let arr = [];

function handlesubmit(event) {

    event.preventDefault();

    let data = document.getElementById("task").value;

    if (data === "") {
        alert("Please enter a task");
        return;
    }

    arr.push(data);

    console.log(arr);

    document.getElementById("URL").innerHTML = "";

    arr.map((element) => {

        let li = document.createElement("li");

        li.innerHTML = element;

        document.getElementById("URL").appendChild(li);

        li.addEventListener("click", () => {

            li.style.display = "none";

        });

    });

    document.getElementById("task").value = "";

}
