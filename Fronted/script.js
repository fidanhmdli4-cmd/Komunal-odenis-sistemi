const apiUrl = "https://localhost:7075/api/User";

// İstifadəçiləri gətir
async function getUsers() {

    try {

        const response = await fetch(apiUrl);

        if (!response.ok) {
            throw new Error("API bağlantı xətası");
        }

        const users = await response.json();

        let tableData = "";

        users.forEach(user => {

            tableData += `
                <tr>
                    <td>${user.id}</td>
                    <td>${user.name}</td>
                    <td>${user.surname}</td>
                    <td>${user.phone}</td>
                </tr>
            `;
        });

        document.getElementById("userTable").innerHTML = tableData;

    } catch (error) {

        console.error(error);

        alert("Backendə qoşulmaq olmadı!");
    }
}

// Yeni istifadəçi əlavə et
async function addUser() {

    const name = document.getElementById("name").value;
    const surname = document.getElementById("surname").value;
    const phone = document.getElementById("phone").value;

    // boş input yoxlaması
    if (name === "" || surname === "" || phone === "") {

        alert("Bütün xanaları doldur!");

        return;
    }

    const newUser = {
        name: name,
        surname: surname,
        phone: phone
    };

    try {

        const response = await fetch(apiUrl, {

            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify(newUser)
        });

        if (!response.ok) {
            throw new Error("İstifadəçi əlavə olunmadı");
        }

        // inputları təmizlə
        document.getElementById("name").value = "";
        document.getElementById("surname").value = "";
        document.getElementById("phone").value = "";

        // yenilə
        getUsers();

    } catch (error) {

        console.error(error);

        alert("POST request xətası!");
    }
}

// səhifə açılan kimi işləsin
getUsers();