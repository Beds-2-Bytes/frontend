const loginButton = document.getElementById('login-btn');
const create = document.getElementById('create-account');

loginButton.addEventListener('click', () => {
    window.location.href = "./login"
});

create.addEventListener('click', () => {
    window.location.href = "./login/register.html"
});