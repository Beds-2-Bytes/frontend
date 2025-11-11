const createAccountButton = document.getElementById('create-account-btn');
const toLogin = document.getElementById('move-to-login');
const username = document.getElementById('username');
const email = document.getElementById('email');
const pwd = document.getElementById('password');
const msg = document.getElementById('message');
const toggle = document.getElementById('togglePwd');

const url = "https://backend-git-2-beds2bytes-backend.2.rahtiapp.fi/users/";

toggle.addEventListener('click', () => {
    const isPwd = pwd.type === 'password';
    pwd.type = isPwd ? 'text' : 'password';
    toggle.textContent = isPwd ? 'Göm' : 'Visa';
    toggle.setAttribute('aria-pressed', String(isPwd));
});

createAccountButton.addEventListener('click', async () => {
    try {
        const response = await fetch(url, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                "username": username.value,
                "email": email.value,
                "password": pwd.value,
                "role": "student"
            })
        });

        if (!response.ok) {
            if (response.status === 400) {
                throw new Error("Email already in use.");
            } else {
                throw new Error("Something went wrong.");
            }
        };

        const data = await response.json();
        console.log(data)
        showMessage("Användare " + data.username + " skapad", false)

    } catch (error) {
        console.error("Login failed:", error.message);
        showMessage(error.message, true)
    }
});

toLogin.addEventListener('click', () => {
    window.location.href = "./index.html"
})

function showMessage(text, isError) {
    msg.textContent = text;
    msg.classList.remove('hidden');
    msg.style.color = isError ? '#b91c1c' : '#064e3b';
}