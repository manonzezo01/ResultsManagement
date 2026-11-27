
// ======================================
// 1. Student Class - Encapsulation
// ======================================

class Student {

    // Private Fields
    #grade1;
    #grade2;
    #grade3;
    #attendance;

    constructor(name, grade1, grade2, grade3, attendance) {

        // Validate Name
        if (!name || name.trim() === "") {
            throw new Error("من فضلك أدخل اسم الطالب");
        }

        this.name = name.trim();

        // Setters
        this.grade1 = grade1;
        this.grade2 = grade2;
        this.grade3 = grade3;
        this.attendance = attendance;
    }

    // Grade 1 Setter & Getter
    set grade1(value) {

        if (value === "" || value === null || value === undefined) {
            throw new Error("درجة المادة الأولى مطلوبة");
        }

        value = Number(value);

        if (!Number.isFinite(value) || value < 0 || value > 100) {
            throw new Error("درجة المادة الأولى يجب أن تكون بين 0 و100");
        }

        this.#grade1 = value;
    }

    get grade1() {
        return this.#grade1;
    }

    // Grade 2 Setter & Getter
    set grade2(value) {

        if (value === "" || value === null || value === undefined) {
            throw new Error("درجة المادة الثانية مطلوبة");
        }

        value = Number(value);

        if (!Number.isFinite(value) || value < 0 || value > 100) {
            throw new Error("درجة المادة الثانية يجب أن تكون بين 0 و100");
        }

        this.#grade2 = value;
    }

    get grade2() {
        return this.#grade2;
    }

    // Grade 3 Setter & Getter
    set grade3(value) {

        if (value === "" || value === null || value === undefined) {
            throw new Error("درجة المادة الثالثة مطلوبة");
        }

        value = Number(value);

        if (!Number.isFinite(value) || value < 0 || value > 100) {
            throw new Error("درجة المادة الثالثة يجب أن تكون بين 0 و100");
        }

        this.#grade3 = value;
    }

    get grade3() {
        return this.#grade3;
    }

    // Attendance Setter & Getter
    set attendance(value) {

        if (value === "" || value === null || value === undefined) {
            throw new Error("نسبة الحضور مطلوبة");
        }

        value = Number(value);

        if (!Number.isFinite(value) || value < 0 || value > 100) {
            throw new Error("نسبة الحضور يجب أن تكون بين 0 و100");
        }

        this.#attendance = value;
    }

    get attendance() {
        return this.#attendance;
    }

    // Calculate Average
    get average() {
        return (this.#grade1 + this.#grade2 + this.#grade3) / 3;
    }

}


// ======================================
// 2. Students Array
// ======================================

const studentsList = [];


// ======================================
// 3. Get HTML Elements
// ======================================

const studentForm = document.getElementById("studentForm");

const studentName = document.getElementById("studentName");

const grade1 = document.getElementById("grade1");
const grade2 = document.getElementById("grade2");
const grade3 = document.getElementById("grade3");

const attendance = document.getElementById("attendance");

const studentsTable = document.getElementById("studentsTable");

const errorMessage = document.getElementById("errorMessage");

const successMessage = document.getElementById("successMessage");

const mercyBtn = document.getElementById("mercyBtn");

const mercyReport = document.getElementById("mercyReport");

const totalStudents = document.getElementById("totalStudents");

const overallAverage = document.getElementById("overallAverage");

const failedStudents = document.getElementById("failedStudents");


// ======================================
// 4. Helper Functions
// ======================================

// Prevent HTML injection in student names
function escapeHTML(value) {
    return String(value).replace(/[&<>"']/g, function (character) {
        const entities = {
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#39;"
        };

        return entities[character];
    });
}

// Format numbers
function formatNumber(number) {
    return Number(number.toFixed(2));
}

// Display Messages
function showError(message) {

    errorMessage.textContent = message;
    errorMessage.classList.remove("d-none");

    successMessage.classList.add("d-none");
}

function showSuccess(message) {

    successMessage.textContent = message;
    successMessage.classList.remove("d-none");

    errorMessage.classList.add("d-none");
}


// ======================================
// 5. Render Students
// ======================================

function displayStudents() {

    studentsTable.innerHTML = "";

    if (studentsList.length === 0) {

        studentsTable.innerHTML = `
            <tr>
                <td colspan="7" class="empty-message">
                    لا يوجد طلاب حتى الآن
                </td>
            </tr>
        `;

        updateStatistics();
        return;
    }

    studentsList.forEach((student, index) => {

        const row = document.createElement("tr");

        row.innerHTML = `
            <td>${index + 1}</td>
            <td>${escapeHTML(student.name)}</td>
            <td>${student.grade1}</td>
            <td>${student.grade2}</td>
            <td>${student.grade3}</td>
            <td>${student.attendance}%</td>
            <td>
                <strong>${formatNumber(student.average)}</strong>
            </td>
        `;

        studentsTable.appendChild(row);

    });

    updateStatistics();
}


// ======================================
// 6. Update Statistics
// ======================================

function updateStatistics() {

    totalStudents.textContent = studentsList.length;

    if (studentsList.length === 0) {

        overallAverage.textContent = "0";
        failedStudents.textContent = "0";

        return;
    }

    const totalAverage = studentsList.reduce((sum, student) => {
        return sum + student.average;
    }, 0);

    overallAverage.textContent = formatNumber(
        totalAverage / studentsList.length
    );

    const failedCount = studentsList.filter(student => {
        return student.average < 50;
    }).length;

    failedStudents.textContent = failedCount;
}


// ======================================
// 7. Add Student - Try & Catch
// ======================================

studentForm.addEventListener("submit", function(event) {

    event.preventDefault();

    try {

        // Create New Student
        const student = new Student(
            studentName.value,
            grade1.value,
            grade2.value,
            grade3.value,
            attendance.value
        );

        // Add Student To Array
        studentsList.push(student);

        // Display Students
        displayStudents();

        // Clear Form
        studentForm.reset();

        // Display Success Message
        showSuccess("تمت إضافة الطالب بنجاح!");

        // Clear Previous Mercy Report
        mercyReport.innerHTML = `
            <div class="empty-message">
                تمت إضافة طالب جديد. يمكنك إعادة تفعيل لجنة الرأفة.
            </div>
        `;

    }

    catch(error) {

        // Display Error On Screen
        showError(error.message);

    }

});


// ======================================
// 8. Mercy Committee
// Filter + Map + Reduce
// ======================================

mercyBtn.addEventListener("click", function() {

    // Hide Old Messages
    errorMessage.classList.add("d-none");
    successMessage.classList.add("d-none");

    // Step 1: Filter
    const strugglingStudents = studentsList.filter(student => {

        return student.average >= 40 && student.average <= 49;

    });

    // Check If No Students
    if (strugglingStudents.length === 0) {

        mercyReport.innerHTML = `
            <div class="alert alert-info">
                لا يوجد طلاب مستحقون للجنة الرأفة حاليًا.
            </div>
        `;

        return;
    }

    // Step 2: Map
    const studentsAfterMercy = strugglingStudents.map(student => {

        return {
            name: student.name,
            oldAverage: student.average,
            newAverage: student.average + 5
        };

    });

    // Step 3: Reduce
    const totalNewAverage = studentsAfterMercy.reduce((sum, student) => {

        return sum + student.newAverage;

    }, 0);

    // Calculate General Average
    const generalAverage = totalNewAverage / studentsAfterMercy.length;

    // Step 4: Display Report
    mercyReport.innerHTML = `
        <div class="report-box">

            <h4 class="mb-3">📋 التقرير النهائي للجنة الرأفة</h4>

            <p>
                <strong>عدد الطلاب المتعثرين:</strong>
                ${studentsAfterMercy.length}
            </p>

            <p>
                <strong>المتوسط العام بعد الرأفة:</strong>
                ${formatNumber(generalAverage)}
            </p>

            <hr>

            <h5 class="mb-3">أسماء الطلاب ونتائجهم:</h5>

            <div class="table-responsive">

                <table class="table table-bordered text-center">

                    <thead>
                        <tr>
                            <th>اسم الطالب</th>
                            <th>المتوسط قبل الرأفة</th>
                            <th>المتوسط بعد الرأفة</th>
                        </tr>
                    </thead>

                    <tbody>

                        ${studentsAfterMercy.map(student => `
                            <tr>
                                <td>${escapeHTML(student.name)}</td>
                                <td>${formatNumber(student.oldAverage)}</td>
                                <td>
                                    <strong class="text-success">
                                        ${formatNumber(student.newAverage)}
                                    </strong>
                                </td>
                            </tr>
                        `).join("")}

                    </tbody>

                </table>

            </div>

        </div>
    `;

});
