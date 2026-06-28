// ======================================================
// TRANSAKSI KATALOG LAGU
// ======================================================

const transactionForm = document.getElementById("transactionForm");

if (transactionForm) {

    let transactionCount =
        document.querySelectorAll("#transactionTableBody tr").length;

    transactionForm.addEventListener("submit", function (e) {

        e.preventDefault();

        const selectLagu = document.getElementById("namaBarang");
        const selectedOption = selectLagu.options[selectLagu.selectedIndex];

        const namaLagu = selectLagu.value;
        const harga = parseInt(selectedOption.getAttribute("data-harga"));
        const jumlah = parseInt(document.getElementById("jumlahBarang").value);

        if (namaLagu === "" || isNaN(jumlah) || jumlah <= 0) {

            alert("Silakan pilih lagu dan isi jumlah pembelian.");
            return;

        }

        const total = harga * jumlah;

        transactionCount++;

        const rupiah = new Intl.NumberFormat("id-ID", {

            style: "currency",
            currency: "IDR",
            minimumFractionDigits: 0

        });

        const tbody = document.getElementById("transactionTableBody");

        const row = document.createElement("tr");

        row.innerHTML = `
            <td>${transactionCount}</td>
            <td>${namaLagu}</td>
            <td>${jumlah}</td>
            <td>${rupiah.format(harga)}</td>
            <td>${rupiah.format(total)}</td>
        `;

        tbody.appendChild(row);

        transactionForm.reset();

        alert("Transaksi berhasil ditambahkan!");

    });

}


// ======================================================
// LOGIN
// ======================================================

const loginForm = document.getElementById("loginForm");

if (loginForm) {

    loginForm.addEventListener("submit", function (e) {

        e.preventDefault();

        const username = document.getElementById("username").value.trim();
        const password = document.getElementById("password").value.trim();

        if (username === "" || password === "") {

            alert("Username dan Password tidak boleh kosong!");
            return;

        }

        // Username dan Password contoh
        if (username === "admin" && password === "12345") {

            alert("Login berhasil. Selamat datang, " + username + "!");

            this.reset();

            // Pindah ke halaman beranda
            window.location.href = "index.html";

        } else {

            alert("Username atau Password salah!");

        }

    });

}