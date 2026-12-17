
// Mengambil elemen dari halaman
const loginForm = document.getElementById("loginForm");
const usernameInput = document.getElementById("username");
const passwordInput = document.getElementById("password");
const errorMessage = document.getElementById("errorMessage");
const togglePassword = document.getElementById("togglePassword");

// Data login demonstrasi
const correctUsername = "adriansyah";
const correctPassword = "portfolio123";

// Fungsi tampil dan sembunyikan password
togglePassword.addEventListener("click", function() {

    if (passwordInput.type === "password") {
        passwordInput.type = "text";
        togglePassword.textContent = "Sembunyikan";
    } else {
        passwordInput.type = "password";
        togglePassword.textContent = "Tampilkan";
    }

});

// Memproses login
loginForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const username = usernameInput.value.trim();
    const password = passwordInput.value;

    // Memeriksa username dan password
    if (
        username === correctUsername &&
        password === correctPassword
    ) {
        // Menyimpan status login
        sessionStorage.setItem("isLoggedIn", "true");

        // Mengarahkan pengguna ke halaman portfolio
        window.location.href = "index.html";

    } else {
        // Menampilkan pesan kesalahan
        errorMessage.textContent =
            "Username atau password yang Anda masukkan salah.";
    }

});
