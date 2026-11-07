
const loadButton = document.getElementById("load-users");
const usersContainer = document.getElementById("users-container");
const statusText = document.getElementById("status");

loadButton.addEventListener("click", function () {
    loadButton.disabled = true;
    statusText.textContent = "Завантаження...";
    usersContainer.replaceChildren();

    fetch("https://randomuser.me/api/?results=5")
        .then(function (response) {
            if (!response.ok) {
                throw new Error("Помилка HTTP: " + response.status);
            }

            return response.json();
        })
        .then(function (data) {
            data.results.forEach(function (user) {
                const card = document.createElement("div");
                card.className = "user-card";

                const image = document.createElement("img");
                image.src = user.picture.large;
                image.alt = "Фото користувача";

                const info = document.createElement("div");
                info.className = "user-info";

                const name = document.createElement("p");
                name.textContent =
                    "Ім'я: " + user.name.first + " " + user.name.last;

                const phone = document.createElement("p");
                phone.textContent = "Телефон: " + user.cell;

                const city = document.createElement("p");
                city.textContent = "Місто: " + user.location.city;

                const country = document.createElement("p");
                country.textContent = "Країна: " + user.location.country;

                info.append(name, phone, city, country);
                card.append(image, info);
                usersContainer.appendChild(card);
            });

            statusText.textContent = "Дані успішно завантажено!";
        })
        .catch(function (error) {
            statusText.textContent =
                "Не вдалося отримати дані: " + error.message;
            console.error(error);
        })
        .finally(function () {
            loadButton.disabled = false;
        });
});
