function validasi() {
    let nama = document.getElementById("nama").value;
    let email = document.getElementById("email").value;
    let password = document.getElementById("password").value;

    if (nama === "" || email === "" || password === "") {
        alert("Semua field wajib diisi!");
        return false;
    }

    alert("Pendaftaran berhasil!");
    return true;
}
