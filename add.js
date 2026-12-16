const studentForm = document.getElementById("studentForm");
const recordsTable = document.getElementById("studentRecords");
const emptyMessage = document.getElementById("emptyMessage");
const recordsContainer = document.querySelector(".records-container");

let students = [];

if (sessionStorage.getItem("isLoggedIn") !== "true") {
    window.location.replace("login.html");
}

const lrnInput = studentForm.querySelector('[name="lrn"]');

if (lrnInput) {
    lrnInput.setAttribute("maxlength", "12");
    lrnInput.setAttribute("inputmode", "numeric");

    lrnInput.addEventListener("input", function () {
        this.value = this.value.replace(/\D/g, "").slice(0, 12);
    });
}

const contactInput = studentForm.querySelector(
    '[name="contactNumber"], [name="contact"], [name="phone"]'
);

if (contactInput) {
    contactInput.setAttribute("inputmode", "numeric");

    contactInput.addEventListener("input", function () {
        this.value = this.value.replace(/\D/g, "");
    });
}

function getValue(...names) {
    for (const name of names) {
        const field =
            studentForm.elements.namedItem(name) ||
            document.getElementById(name);

        if (field && field.value !== undefined) {
            return String(field.value).trim();
        }
    }

    return "";
}

const gradeInput = document.getElementById("grade");
const clusterInput = document.getElementById("cluster");
const sectionInput = document.getElementById("section");


const juniorClusters = ["REGULAR", "SPJ", "SPECIAL", "STE", "SPM", "SPFL"];

const seniorHighClusters = [
    "Academic - SCIENCE, TECHNOLOGY, ENGINEERING AND MATHEMATICS",
    "Academic - BUSINESS AND ENTREPRENEURSHIP",
    "Academic - ARTS, SOCIAL SCIENCE AND HUMANITIES",
    "Academic - SPORTS, HEALTH AND WELLNESS",
    "TechPro - ICT SUPPORT AND COMPUTER PROGRAMMING TECHNOLOGIES",
    "TechPro - ICT.COMPUTER SYSTEM SERVICING",
    "TechPro - INDUSTRIAL TECHNOLOGIES",
    "TechPro - CONSTRUCTION BUILDING TECHNOLOGIES",
    "TechPro - AUTOMOTIVE AND SMALL ENGINE TECHNOLOGIES",
    "TechPro - HOSPITALITY AND TOURISM",
    "TechPro - CREATIVITY AND DESIGN TECHNOLOGIES"
];

const clustersByGrade = {
    "Grade 7": juniorClusters,
    "Grade 8": juniorClusters,
    "Grade 9": juniorClusters,
    "Grade 10": juniorClusters,
    "Grade 11": seniorHighClusters,
    "Grade 12": seniorHighClusters
};

const juniorSections = [
    "Ruby",
    "Opal",
    "Emerald",
    "Diamond",
    "Gomez",
    "Rizal",
    "Oriol",
    "Agonsilio",
    "Jeana",
    "Malvar",
    "Pakak"

];

const clusterSections = {
   
    "Academic - SCIENCE, TECHNOLOGY, ENGINEERING AND MATHEMATICS": [
        "STEM 1", "STEM 2", "STEM 3", "STEM 4", "STEM 5"
    ],
    "Academic - BUSINESS AND ENTREPRENEURSHIP": [
        "ABM 1", "ABM 2", "ABM 3", "ABM 4", "ABM 5"
    ],
    "Academic - ARTS, SOCIAL SCIENCE AND HUMANITIES": [
        "HUMSS 1", "HUMSS 2", "HUMSS 3", "HUMSS 4", "HUMSS 5"
    ],
    "Academic - SPORTS, HEALTH AND WELLNESS": [
        "SPORTS 1", "SPORTS 2", "SPORTS 3", "SPORTS 4", "SPORTS 5"
    ],

  
    "TechPro - ICT SUPPORT AND COMPUTER PROGRAMMING TECHNOLOGIES": [
        "ICPT 1", "ICPT 2",
    ],
    "TechPro - ICT.COMPUTER SYSTEM SERVICING": [
        "CSS 1", "CSS 2",
    ],
    "TechPro - INDUSTRIAL TECHNOLOGIES": [
        "IND 1", "IND 2", "IND 3", "IND 4", "IND 5"
    ],
    "TechPro - CONSTRUCTION BUILDING TECHNOLOGIES": [
        "CBT 1", "CBT 2", "CBT 3", "CBT 4", "CBT 5"
    ],
    "TechPro - AUTOMOTIVE AND SMALL ENGINE TECHNOLOGIES": [
        "ASET 1", "ASET 2", "ASET 3", "ASET 4", "ASET 5"
    ],
    "TechPro - HOSPITALITY AND TOURISM": [
        "HT 1", "HT 2", "HT 3", "HT 4", "HT 5"
    ],
    "TechPro - CREATIVITY AND DESIGN TECHNOLOGIES": [
        "CDT 1", "CDT 2", "CDT 3", "CDT 4", "CDT 5"
    ]
};



function updateGradeOptions() {
    if (!gradeInput) return;

    const grade = gradeInput.value;

    if (clusterInput) {
        clusterInput.innerHTML =
            '<option value="">Select Cluster</option>';

        const clusters = clustersByGrade[grade] || [];

        clusterInput.disabled = clusters.length === 0;

        clusters.forEach(function (cluster) {
            const option = document.createElement("option");
            option.value = cluster;
            option.textContent = cluster;
            clusterInput.appendChild(option);
        });
    }

    updateSectionOptions();
}

function updateSectionOptions() {
    if (!gradeInput || !sectionInput) return;

    const grade = gradeInput.value;
    let sections = [];

    if (
        grade === "Grade 7" ||
        grade === "Grade 8" ||
        grade === "Grade 9" ||
        grade === "Grade 10"
    ) {
        sections = juniorSections;
    } else if (
        grade === "Grade 11" ||
        grade === "Grade 12"
    ) {
        const selectedCluster = clusterInput ? clusterInput.value : "";
        sections = clusterSections[selectedCluster] || [];
    }

    sectionInput.innerHTML =
        '<option value="">Select Section</option>';

    sections.forEach(function (section) {
        const option = document.createElement("option");
        option.value = section;
        option.textContent = section;
        sectionInput.appendChild(option);
    });
}


if (gradeInput) {
    gradeInput.addEventListener("change", updateGradeOptions);
    updateGradeOptions();
}

if (clusterInput) {
    clusterInput.addEventListener("change", updateSectionOptions);
}



const birthdateInput = document.getElementById("birthdate");

if (birthdateInput) {
    const today = new Date();

    const year = today.getFullYear();
    const month = String(today.getMonth() + 1).padStart(2, "0");
    const day = String(today.getDate()).padStart(2, "0");

    birthdateInput.max = year + "-" + month + "-" + day;
}



function displayStudents() {
    recordsTable.innerHTML = "";

    if (students.length === 0) {
        emptyMessage.style.display = "block";
        emptyMessage.textContent = "No student records yet.";
        return;
    }

    emptyMessage.style.display = "none";

    students.forEach(function (student, index) {
        const row = document.createElement("tr");

        const deleteCell = document.createElement("td");
        const deleteButton = document.createElement("button");

        deleteButton.textContent = "DELETE";
        deleteButton.type = "button";
        deleteButton.className = "delete-btn";

        deleteButton.addEventListener("click", function () {
            students = [];
            displayStudents();
        });

        deleteCell.appendChild(deleteButton);
        row.appendChild(deleteCell);

        const values = [
            student.lrn,
            student.fullName,
            student.grade,
            student.cluster,
            student.section,
            student.gender,
            student.birthdate,
            student.religion,
            student.parentGuardian,
            student.address,
            student.contactNumber,
            student.typeOfStudent,
            student.schoolLastAttended
        ];

        values.forEach(function (value) {
            const cell = document.createElement("td");
            cell.textContent = value || "-";
            row.appendChild(cell);
        });

        recordsTable.appendChild(row);
    });
}



studentForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const student = {
        lrn: getValue("lrn"),

        firstName: getValue("firstName"),
        middleName: getValue("middleName"),
        lastName: getValue("lastName"),
        extension: getValue("extension"),

        grade: getValue("grade"),
        cluster: getValue("cluster"),
        section: getValue("section"),
        gender: getValue("gender"),

        birthdate: getValue("birthdate", "birthDate"),
        religion: getValue("religion"),

        parentGuardian: getValue(
            "parentGuardian",
            "parent",
            "guardian"
        ),

        address: getValue("address", "completeAddress"),

        contactNumber: getValue(
            "contactNumber",
            "contact",
            "phone"
        ),

        typeOfStudent: getValue(
            "typeOfStudent",
            "studentType"
        ),

        schoolLastAttended: getValue(
            "schoolLastAttended",
            "previousSchool"
        )
    };

    student.fullName = [
        student.firstName,
        student.middleName,
        student.lastName,
        student.extension
    ].filter(Boolean).join(" ");

    if (!student.lrn || student.lrn.length !== 12) {
        alert("LRN must contain exactly 12 digits.");
        return;
    }

    const duplicateLrn = students.some(function (existingStudent) {
        return existingStudent.lrn === student.lrn;
    });

    if (duplicateLrn) {
        alert("This LRN already exists. Please enter a different LRN.");
        return;
    }

    if (!student.fullName) {
        alert("Please enter the student's name.");
        return;
    }

    if (!student.grade) {
        alert("Please select a grade.");
        return;
    }

    if (
        (student.grade === "Grade 11" ||
         student.grade === "Grade 12") &&
        !student.cluster
    ) {
        alert("Please select a cluster.");
        return;
    }

    students = [student];

    displayStudents();
    studentForm.reset();

    updateGradeOptions();

    if (recordsContainer) {
        recordsContainer.scrollIntoView({
            behavior: "smooth",
            block: "start"
        });
    }
});



const logoutBtn = document.getElementById("logoutBtn");

function showLoading(message) {
    const loadingScreen = document.getElementById("loadingScreen");
    const loadingText = document.getElementById("loadingText");

    loadingText.textContent = message;
    loadingScreen.classList.add("active");
}

if (logoutBtn) {
    logoutBtn.addEventListener("click", function () {
        const confirmLogout = confirm("Are you sure you want to logout?");

        if (confirmLogout) {
            showLoading("Logging out...");

            setTimeout(function () {
                sessionStorage.removeItem("isLoggedIn");
                window.location.replace("login.html");
            }, 1500);
        }
    });
}

displayStudents();
