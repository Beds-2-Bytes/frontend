const loginButton = document.getElementById('login-btn');
const email = document.getElementById('email');
const pwd = document.getElementById('password');
const msg = document.getElementById('message');
const toggle = document.getElementById('togglePwd');
const create = document.getElementById('create-account');

const url = "https://backend-git-2-beds2bytes-backend.2.rahtiapp.fi/users/";

toggle.addEventListener('click', () => {
    const isPwd = pwd.type === 'password';
    pwd.type = isPwd ? 'text' : 'password';
    toggle.textContent = isPwd ? 'Hide' : 'Show';
    toggle.setAttribute('aria-pressed', String(isPwd));
});

loginButton.addEventListener('click', async (e) => {
    try {
        const response = await fetch(url + "login", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                "email": email.value,
                "password": pwd.value
            })
        });

        if (!response.ok) {
            if (response.status === 404) {
                throw new Error("User not found.");
            } else if (response.status === 401) {
                throw new Error("Email or password wrong.");
            } else {
                throw new Error("Something went wrong.");
            }
        }

        const data = await response.json();
        console.log(data)
        showMessage("Welcome " + email.value, false)

        const token = data.access_token;
        const role = data.user.role;
        localStorage.setItem("jwt", token);
        localStorage.setItem("role", role);
        window.location.href = "../simulations"

    } catch (error) {
        console.error("Login failed:", error.message);
        showMessage(error.message, true)
    }
});

create.addEventListener('click', () => {
    window.location.href = "./register.html"
});

function showMessage(text, isError) {
    msg.textContent = text;
    msg.classList.remove('hidden');
    msg.style.color = isError ? '#b91c1c' : '#064e3b';
}