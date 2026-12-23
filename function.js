
function masuk(event, form) {

    event.preventDefault();

    var username = form.username.value;
    var password = form.password.value;

    var u1 = "tatum01@puti.com";
    var p1 = "tatum1234.puti.com";
    var u2 = "fahmi02@puti.com";
    var p2 = "fahmi1234.puti.com";

    var a1 = "admin1@adminputi.com";
    var ap1 = "adminafcel.1234";

    let pesan = "";
    let pesan2 = "";

    if (username && password) {
        if (username === u1) {
            if (password === p1) {
                pesan = "Login Berhasil";
                pesan2 = "Selamat datang, Tatum Mina!";
            } else {
                pesan = "Maaf password anda salah!";
            }
        } else if (username === u2) {
            if (password === p2) {
                pesan = "Login Berhasil";
                pesan2 = "Selamat datang, Afcel Fahmi!";
            } else {
            pesan = "Maaf password anda salah!";
            }
        } else if (username === a1) {
            if (password === ap1) {
                pesan = "Login Sebagai Admin Berhasil!";
                pesan2 = "Selamat datang, Afcel!";
            } else {
            pesan = "Maaf password anda salah!";
            }
        } else {
            pesan = "Maaf username anda salah!";
        }
    } else {
        pesan = "Mohon Masukkan Username dan Password!";
    }

    alert(pesan);
    
    if (pesan2 !== "") {
        alert(pesan2);
    }

    if (pesan === "Login Berhasil") {
        window.location.href = "https://forms.gle/3BBBZPnZzSNDqWUi6";
    } else if (pesan === "Login Sebagai Admin Berhasil!") {
        window.location.href = "dashboard.html";
    } else {
        alert("Login Error");
    }
}

 function logout() {
    alert("Yakin ingin keluar dari sistem?");
    var click = prompt("Masukkan kata 'yes', jika tidak biarkan kosong!")
    if(click === "yes") {
        alert("Telah keluar dari sistem")
         window.location.href = "index.html";
    } else {
        alert("Tetap disini");
        window.location.href = "dashboard.html";
    }
   
}