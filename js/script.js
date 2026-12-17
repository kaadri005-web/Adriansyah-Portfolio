
// Memeriksa status login pengguna
const isLoggedIn = sessionStorage.getItem("isLoggedIn");

// Jika belum login, arahkan ke halaman login
if (isLoggedIn !== "true") {
    window.location.href = "login.html";
}

// Mengambil tombol logout
const logoutButton = document.getElementById("logoutButton");

// Menjalankan fungsi logout
logoutButton.addEventListener("click", function() {

    // Menghapus status login
    sessionStorage.removeItem("isLoggedIn");

    // Kembali ke halaman login
    window.location.href = "login.html";

});
