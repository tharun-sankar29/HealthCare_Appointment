// ===============================
// SECTION NAVIGATION
// ===============================

function showSection(sectionId) {

    const sections =
        document.querySelectorAll(".section");

    sections.forEach(section => {
        section.classList.remove("active");
    });


    document.getElementById(sectionId)
        .classList.add("active");


    const buttons =
        document.querySelectorAll(".nav-btn");

    buttons.forEach(button => {
        button.classList.remove("active");
    });


    buttons.forEach(button => {

        if (
            button.getAttribute("onclick") ===
            `showSection('${sectionId}')`
        ) {

            button.classList.add("active");

        }

    });

}


// ===============================
// OPEN CONSULTATION
// ===============================

function openConsultation(patientName) {

    document.getElementById(
        "consultationPatient"
    ).textContent =
        "Consultation for " + patientName;


    showSection("consultation");

}


// ===============================
// APPOINTMENT FILTER
// ===============================

function filterAppointments(type) {

    const rows =
        document.querySelectorAll(".appointment-row");


    rows.forEach(row => {

        if (
            type === "all" ||
            row.dataset.type === type
        ) {

            row.style.display = "grid";

        } else {

            row.style.display = "none";

        }

    });


    const buttons =
        document.querySelectorAll(".filter-btn");


    buttons.forEach(button => {
        button.classList.remove("active");
    });


    event.target.classList.add("active");

}


// ===============================
// PATIENT SEARCH
// ===============================

function searchPatients() {

    const search =
        document.getElementById(
            "patientSearch"
        ).value.toLowerCase();


    const patients =
        document.querySelectorAll(
            ".patient-card"
        );


    patients.forEach(patient => {

        const name =
            patient.querySelector("h3")
                .textContent
                .toLowerCase();


        if (name.includes(search)) {

            patient.style.display = "block";

        } else {

            patient.style.display = "none";

        }

    });

}


// ===============================
// VIEW PATIENT
// ===============================

function viewPatient(patientName) {

    alert(
        "Patient profile for " +
        patientName +
        " will be connected to the backend later."
    );

}


// ===============================
// ADD MEDICINE
// ===============================

function addMedicine() {

    const medicine =
        document.getElementById(
            "medicine"
        ).value.trim();


    const dosage =
        document.getElementById(
            "dosage"
        ).value.trim();


    const frequency =
        document.getElementById(
            "frequency"
        ).value;


    if (
        medicine === "" ||
        dosage === "" ||
        frequency === ""
    ) {

        alert(
            "Please enter medicine, dosage and frequency."
        );

        return;
    }


    const medicineList =
        document.getElementById(
            "medicineList"
        );


    const medicineItem =
        document.createElement("div");


    medicineItem.className =
        "medicine-item";


    medicineItem.innerHTML = `

        <div>

            <strong>${medicine}</strong>

            <p>
                ${dosage} - ${frequency}
            </p>

        </div>

        <button
            class="remove-medicine"
            onclick="this.parentElement.remove()">

            Remove

        </button>

    `;


    medicineList.appendChild(
        medicineItem
    );


    // Clear fields

    document.getElementById(
        "medicine"
    ).value = "";

    document.getElementById(
        "dosage"
    ).value = "";

    document.getElementById(
        "frequency"
    ).value = "";

}


// ===============================
// COMPLETE CONSULTATION
// ===============================

function completeConsultation() {

    const notes =
        document.getElementById(
            "doctorNotes"
        ).value.trim();


    if (notes === "") {

        alert(
            "Please enter consultation notes first."
        );

        return;

    }


    alert(
        "Consultation completed successfully."
    );


    showSection("appointments");

}


// ===============================
// SAVE PROFILE
// ===============================

function saveProfile() {

    alert(
        "Profile saved successfully."
    );

}


// ===============================
// LOGOUT
// ===============================

function logout() {

    const confirmation =
        confirm(
            "Are you sure you want to logout?"
        );


    if (confirmation) {

        // Change this to your actual login page
        window.location.href =
            "index.html";

    }

}