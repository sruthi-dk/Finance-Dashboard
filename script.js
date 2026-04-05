const search = document.getElementById("search");
const list = document.getElementById("list");

search.addEventListener("keyup", function () {
    let filter = search.value.toLowerCase();
    let items = list.getElementsByTagName("li");

    for (let i = 0; i < items.length; i++) {
        let text = items[i].textContent.toLowerCase();

        if (text.includes(filter)) {
            items[i].style.display = "";
        } else {
            items[i].style.display = "none";
        }
    }
});