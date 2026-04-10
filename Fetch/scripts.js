const gitHubUsersAPI = `https://api.github.com/users`;

const user_img_obj = document.getElementById("user_img");
const login_search_field = document.getElementById("login_search")
const card_name_field = document.getElementById("card_name")
const card_login_field = document.getElementById("card_login")
const card_git_field = document.getElementById("card_git")
const card_blog_field = document.getElementById("card_blog")
const card_city_field = document.getElementById("card_city")
const card_email_field = document.getElementById("card_email")
const card_followers_field = document.getElementById("card_followers")
const card_following_field = document.getElementById("card_following")
const search_btn_obj = document.getElementById("search_btn");

async function getAPIResult() {
    let response = await fetch(gitHubUsersAPI);
    const json = await response.json();
    return json;
}

function getUserLogin() {
    return login_search_field.value;
}

function getSetLogins(users_list) {
    const set_logins = new Set();
    for (let i = 0; i < users_list.length; ++i) {
        set_logins.add(users_list[i].login)
    }
    return set_logins;
}

async function getUserJson(login) {
    let response = await fetch(gitHubUsersAPI + `/${login}`);
    const json = await response.json();
    return json;
}

function setInfoByUserJson(user_json) {
    user_img_obj.src = user_json.avatar_url;
    card_name_field.textContent = user_json.name != null ? user_json.name : "No name";
    card_login_field.textContent = user_json.login != null ? user_json.login : "No login";
    card_git_field.textContent = user_json.html_url != null ? user_json.html_url : "No git";;
    card_git_field.href = user_json.html_url != null ? user_json.html_url : "#";
    card_blog_field.textContent = user_json.blog != null ? user_json.blog : "No blog";
    card_blog_field.href = user_json.blog != null ? user_json.blog : "#";
    card_city_field.textContent = user_json.location != null ? user_json.location : "No city";
    card_email_field.textContent = user_json.email != null ? user_json.email : "No email";
    card_followers_field.textContent = user_json.followers != null ? user_json.followers : "No followers";
    card_following_field.textContent = user_json.following != null ? user_json.following : "No following";
}

async function searchUser() {
    const login = getUserLogin();
    const users_list = await getAPIResult();
    const set_logins = getSetLogins(users_list);

    if (!set_logins.has(login)) return

    const user_json = await getUserJson(login);
    setInfoByUserJson(user_json);
}

function main() {
    search_btn_obj.onclick = searchUser;
}

main();