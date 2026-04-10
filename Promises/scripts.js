const main_tbody = document.getElementById("main-tbody");
const main_thead = document.getElementById("main-thead");
const main_menu_btn = document.getElementById("main-menu-btn");

const users_ref = 'https://jsonplaceholder.typicode.com/users';
const todos_ref = 'https://jsonplaceholder.typicode.com/todos';

function getUsersJson() {
    return fetch(users_ref)
        .then(response => response.json());
}

function getUsersTODOSJson() {
    return fetch(todos_ref)
        .then(response => response.json());
}

function pushUsersToHtml(users_json, users_btn_id_dict) {
    
    for (let i = 0; i < users_json.length; ++i) {
        let user = users_json[i];
        let id = user.id;
        let name = user.name;
        main_tbody.innerHTML += `
        <tr>
        <td>${id}</td>
        <td><button id="${users_btn_id_dict[id]}">${name}</button></td>
        </tr>
        `
    }
    
}

function pushUserTODOSToHtml(user_id) {
    getUsersTODOSJson()
        .then(users_TODOS_json => {
            for (let i = 0; i < users_TODOS_json.length; ++i) {
                const TODO = users_TODOS_json[i];
                if (String(TODO.userId) === String(user_id)) {
                    main_tbody.innerHTML += `
                    <tr>
                    <td>${TODO.title}</td>
                    <td>${TODO.completed ? "Completed" : "Uncompleted"}</td>
                    </tr>
                    `
                }
            }
        })
}


function setupUserButton(users_btn_id_dict) {
    for (const user_id of Object.keys(users_btn_id_dict)) {
        const btn = document.getElementById(users_btn_id_dict[user_id]);
        btn.onclick = () => openUserTODOS(user_id);
    }
}

function clearHtmlObject(html_obj) {
    html_obj.innerHTML = ``;
}

function getUsersBtnIdDict(users_json) {
    let users_btn_id_dict = {};
    for (let i = 0; i < users_json.length; ++i) {
        let id = users_json[i].id;
        users_btn_id_dict[id] = `user-btn-${id}`;
    }
    
    return users_btn_id_dict;
}

function setTHeadTitles(titles) {
    let html_code = `<tr class="table-primary">`;
    
    clearHtmlObject(main_thead);
    for (let i = 0; i < titles.length; ++i) {
        html_code += `<th>${titles[i]}</th>`
    }
    html_code += `</tr>`
    main_thead.innerHTML = html_code;
}

function clearTable() {
    clearHtmlObject(main_tbody);
    clearHtmlObject(main_thead);
}

function openMainMenu() {
    clearTable();
    setTHeadTitles(["Id", "Name"]);

    getUsersJson()
        .then(users_json => {
            console.log(users_json);

            let users_btn_id_dict = getUsersBtnIdDict(users_json);
            pushUsersToHtml(users_json, users_btn_id_dict);
            setupUserButton(users_btn_id_dict);
        })
        .catch(error => console.error(error));
}

function openUserTODOS(user_id) {
    clearTable();
    setTHeadTitles(["Title", "Is Completed"]);
    
    pushUserTODOSToHtml(user_id);
}

function main() {
    main_menu_btn.onclick = openMainMenu;
    openMainMenu();
}

main();