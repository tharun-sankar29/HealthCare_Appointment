// =====================================
// SECTION NAVIGATION
// =====================================

function showSection(sectionId) {

    const sections =
        document.querySelectorAll(".section");

    sections.forEach(section => {
        section.classList.remove("active");
    });


    document
        .getElementById(sectionId)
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


// =====================================
// OPEN ADD DOCTOR FORM
// =====================================

function openDoctorForm() {

    showSection("doctor-form");

}


// =====================================
// SAVE DOCTOR
// =====================================

function saveDoctor() {

    const name =
        document.getElementById(
            "doctorName"
        ).value.trim();


    const email =
        document.getElementById(
            "doctorEmail"
        ).value.trim();


    const specialization =
        document.getElementById(
            "doctorSpecialization"
        ).value;


    const phone =
        document.getElementById(
            "doctorPhone"
        ).value.trim();


    const startTime =
        document.getElementById(
            "startTime"
        ).value;


    const endTime =
        document.getElementById(
            "endTime"
        ).value;


    const slot =
        document.getElementById(
            "slotDuration"
        ).value;


    if (
        name === "" ||
        email === "" ||
        specialization === "" ||
        phone === "" ||
        startTime === "" ||
        endTime === "" ||
        slot === ""
    ) {

        alert(
            "Please fill all doctor details."
        );

        return;

    }


    alert(
        "Doctor added successfully!"
    );


    // Clear form

    document.getElementById(
        "doctorName"
    ).value = "";

    document.getElementById(
        "doctorEmail"
    ).value = "";

    document.getElementById(
        "doctorSpecialization"
    ).value = "";

    document.getElementById(
        "doctorPhone"
    ).value = "";

    document.getElementById(
        "startTime"
    ).value = "";

    document.getElementById(
        "endTime"
    ).value = "";

    document.getElementById(
        "slotDuration"
    ).value = "";


    showSection("doctors");

}


// =====================================
// SEARCH DOCTORS
// =====================================

function searchDoctors() {

    const search =
        document.getElementById(
            "doctorSearch"
        ).value.toLowerCase();


    const doctors =
        document.querySelectorAll(
            ".doctor-row"
        );


    doctors.forEach(doctor => {

        const name =
            doctor.dataset.name;


        if (name.includes(search)) {

            doctor.style.display = "grid";

        } else {

            doctor.style.display = "none";

        }

    });

}


// =====================================
// EDIT DOCTOR
// =====================================

function editDoctor(doctorName) {

    alert(
        "Edit doctor: " +
        doctorName +
        "\n\nBackend functionality will be connected later."
    );

}


// =====================================
// DELETE DOCTOR
// =====================================

function deleteDoctor(doctorName) {

    const confirmation =
        confirm(
            "Are you sure you want to delete " +
            doctorName +
            "?"
        );


    if (confirmation) {

        alert(
            doctorName +
            " deleted successfully."
        );

    }

}


// =====================================
// SEARCH PATIENTS
// =====================================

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


// =====================================
// VIEW PATIENT
// =====================================

function viewPatient(patientName) {

    alert(
        "Patient details for " +
        patientName +
        " will be connected to the backend later."
    );

}


// =====================================
// ADD DOCTOR LEAVE
// =====================================

function addLeave() {

    const doctor =
        document.getElementById(
            "leaveDoctor"
        ).value;


    const date =
        document.getElementById(
            "leaveDate"
        ).value;


    const reason =
        document.getElementById(
            "leaveReason"
        ).value.trim();


    if (
        doctor === "" ||
        date === "" ||
        reason === ""
    ) {

        alert(
            "Please fill all leave details."
        );

        return;

    }


    const leaveList =
        document.getElementById(
            "leaveList"
        );


    const leaveItem =
        document.createElement("div");


    leaveItem.className =
        "leave-item";


    leaveItem.innerHTML = `

        <div>

            <strong>
                ${doctor}
            </strong>

            <p>
                ${date}
            </p>

        </div>

        <span>
            ${reason}
        </span>

        <button
            class="delete-btn"
            onclick="this.parentElement.remove()">

            Remove

        </button>

    `;


    leaveList.appendChild(
        leaveItem
    );


    document.getElementById(
        "leaveDate"
    ).value = "";


    document.getElementById(
        "leaveReason"
    ).value = "";


    alert(
        "Leave added successfully."
    );

}


// =====================================
// LOGOUT
// =====================================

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