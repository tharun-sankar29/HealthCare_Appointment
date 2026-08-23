// Switch between dashboard sections

function showSection(sectionId) {

    // Hide all sections
    const sections = document.querySelectorAll(".section");

    sections.forEach(section => {
        section.classList.remove("active");
    });


    // Show selected section
    document.getElementById(sectionId).classList.add("active");


    // Update sidebar buttons
    const buttons = document.querySelectorAll(".nav-btn");

    buttons.forEach(button => {
        button.classList.remove("active");
    });


    // Find button related to section
    buttons.forEach(button => {

        if (button.getAttribute("onclick") === `showSection('${sectionId}')`) {
            button.classList.add("active");
        }

    });

}


// Search doctors

function searchDoctors() {

    const searchText =
        document.getElementById("doctorSearch")
        .value
        .toLowerCase();

    const specialization =
        document.getElementById("specialization")
        .value;


    const doctors =
        document.querySelectorAll(".doctor-card");


    doctors.forEach(doctor => {

        const doctorName =
            doctor.querySelector("h3")
            .textContent
            .toLowerCase();

        const doctorSpecialization =
            doctor.dataset.specialization;


        const matchesName =
            doctorName.includes(searchText);

        const matchesSpecialization =
            specialization === "all" ||
            doctorSpecialization === specialization;


        if (matchesName && matchesSpecialization) {

            doctor.style.display = "block";

        } else {

            doctor.style.display = "none";

        }

    });

}


// Book appointment

function bookAppointment(doctorName) {

    alert(
        "Appointment booking for " +
        doctorName +
        " will be available soon."
    );

}


// Cancel appointment

function cancelAppointment() {

    const confirmation =
        confirm("Are you sure you want to cancel this appointment?");


    if (confirmation) {

        alert("Appointment cancelled.");

    }

}


// Logout

function logout() {

    const confirmation =
        confirm("Are you sure you want to logout?");


    if (confirmation) {

        // Change this to your actual login page
        window.location.href = "index.html";

    }

}