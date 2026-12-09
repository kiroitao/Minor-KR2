// Загружаем карточки из отдельного файла.
fetch("data/photos.json")
    .then(response => response.json())
    .then(data => {
        let list = document.getElementById("photo-list");
        for (let item of data) {
            list.innerHTML += `
                <article>
                    <a href="${item.photo}" target="_blank">
                        <img src="${item.photo}" alt="${item.title}">
                    </a>
                    <h3>${item.title}</h3>
                    <p>${item.description}</p>
                </article>`;
        }
    })
.catch(() => {
    document.getElementById("people-list").textContent = "Ошибка загрузки";
});
