fetch("data/program.json")
    .then(response => response.json())
    .then(data => {
        document.getElementById("program-title").textContent = data.program.title;
        document.getElementById("program-description").textContent = data.program.description;
        document.getElementById("program-link").href = data.program.programUrl;
        let list = document.getElementById("people-list");
        for (let person of data.people) {
            let links = "";
            if (person.role === "Студент программы") {
                links = `
                    <p><a href="${person.kr1Url}" target="_blank">Контрольная 1</a></p>
                    <p><a href="${person.kr2Url}" target="_blank">Контрольная 2</a></p>`;
            } else {
                links = `
                    <p><a href="${person.siteUrl}" target="_blank">Страница сотрудника</a></p>`;
            }
            list.innerHTML += `
                <article class="person">
                    <img src="${person.photo}" alt="${person.name}">
                    <p>${person.role}</p>
                    <h3>${person.name}</h3>
                    <p><a href="mailto:${person.email}">${person.email}</a></p>
                    ${links}
                </article>`;
        }
    })
    .catch(error => console.error(error));