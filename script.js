
let donors = [
    {name: "Rahul", group: "O+", city: "Bengaluru"},
    {name: "Priya", group: "A+", city: "Mysuru"},
    {name: "Arjun", group: "B+", city: "Bengaluru"},
    {name: "Sneha", group: "AB+", city: "Mangaluru"},
    {name: "Kiran", group: "O-", city: "Bengaluru"}
];

function searchDonors() {
    let group = document.getElementById("bloodGroup").value;
    let city = document.getElementById("location").value.toLowerCase();

    let found = donors.filter(d =>
        d.group === group &&
        d.city.toLowerCase().includes(city)
    );

    let output = document.getElementById("results");

    if (!group) {
        output.innerHTML = "Please select a blood group.";
        return;
    }

    output.innerHTML = found.length
        ? found.map(d => `<div class="donor">
            <h3>${d.name}</h3>
            <p>Blood Group: ${d.group}</p>
            <p>City: ${d.city}</p>
        </div>`).join("")
        : "No matching sample donors found.";
}

function registerDonor() {
    let name = document.getElementById("name").value.trim();
    let city = document.getElementById("city").value.trim();
    let group = document.getElementById("group").value;

    if (!name || !city || !group) {
        document.getElementById("message").innerText =
            "Please fill all the fields.";
        return;
    }

    donors.push({name, city, group});

    document.getElementById("message").innerText =
        "Registration successful!";

    document.getElementById("name").value = "";
    document.getElementById("city").value = "";
    document.getElementById("group").value = "";
}
