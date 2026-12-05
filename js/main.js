// إنشاء Class الطالب
class Student {

    #grade1;
    #grade2;
    #grade3;
    #attendance;

    constructor(name, grade1, grade2, grade3, attendance) {

        this.name = name;

        this.grade1 = grade1;
        this.grade2 = grade2;
        this.grade3 = grade3;
        this.attendance = attendance;
    }

    // التحقق من الدرجات
    validateGrade(value) {

        if (
            value === "" ||
            value === null ||
            !Number.isFinite(Number(value)) ||
            Number(value) < 0 ||
            Number(value) > 100
        ) {
            throw new Error("يجب إدخال درجة صحيحة من 0 إلى 100");
        }

        return Number(value);
    }

    set grade1(value) {
        this.#grade1 = this.validateGrade(value);
    }

    get grade1() {
        return this.#grade1;
    }

    set grade2(value) {
        this.#grade2 = this.validateGrade(value);
    }

    get grade2() {
        return this.#grade2;
    }

    set grade3(value) {
        this.#grade3 = this.validateGrade(value);
    }

    get grade3() {
        return this.#grade3;
    }

    set attendance(value) {
        this.#attendance = this.validateGrade(value);
    }

    get attendance() {
        return this.#attendance;
    }

    // حساب المتوسط
    getAverage() {

        let total = 0;

        let grades = [
            this.#grade1,
            this.#grade2,
            this.#grade3
        ];

        for (let grade of grades) {
            total += grade;
        }

        return total / grades.length;
    }
}


// مصفوفة الطلاب
let studentsList = [];


// عناصر HTML
const studentName = document.getElementById("studentName");
const grade1 = document.getElementById("grade1");
const grade2 = document.getElementById("grade2");
const grade3 = document.getElementById("grade3");
const attendance = document.getElementById("attendance");

const addStudentBtn = document.getElementById("addStudentBtn");
const mercyBtn = document.getElementById("mercyBtn");

const errorBox = document.getElementById("errorBox");
const studentsBox = document.getElementById("studentsBox");
const reportBox = document.getElementById("reportBox");


// عرض الطلاب
function displayStudents() {

    studentsBox.innerHTML = "";

    studentsList.forEach(function(student) {

        let row = document.createElement("tr");

        let values = [
            student.name,
            student.grade1,
            student.grade2,
            student.grade3,
            student.attendance + "%",
            student.getAverage().toFixed(2)
        ];

        values.forEach(function(value) {

            let cell = document.createElement("td");

            cell.textContent = value;

            row.appendChild(cell);
        });

        studentsBox.appendChild(row);
    });
}


// إضافة طالب جديد
addStudentBtn.addEventListener("click", function() {

    try {

        errorBox.textContent = "";
        reportBox.innerHTML = "";

        if (studentName.value.trim() === "") {
            throw new Error("من فضلك أدخل اسم الطالب");
        }

        let student = new Student(
            studentName.value.trim(),
            grade1.value,
            grade2.value,
            grade3.value,
            attendance.value
        );

        studentsList.push(student);

        displayStudents();

        // مسح الخانات
        studentName.value = "";
        grade1.value = "";
        grade2.value = "";
        grade3.value = "";
        attendance.value = "";

    }

    catch(error) {

        errorBox.textContent = error.message;

    }

});


// لجنة الرأفة
mercyBtn.addEventListener("click", function() {

    reportBox.innerHTML = "";

    if (studentsList.length === 0) {

        reportBox.innerHTML =
            "<p class='text-danger'>لا يوجد طلاب لحساب النتائج</p>";

        return;
    }

    // اختيار الطلاب الذين متوسطهم من 40 إلى 49
    let eligibleStudents = studentsList.filter(function(student) {

        let average = student.getAverage();

        return average >= 40 && average <= 49;

    });


    // إضافة 5 درجات للمتوسط
    let mercyResults = eligibleStudents.map(function(student) {

        return {
            name: student.name,
            oldAverage: student.getAverage(),
            newAverage: Math.min(student.getAverage() + 5, 100)
        };

    });


    // حساب المتوسط العام
    let totalAverage = mercyResults.reduce(function(total, student) {

        return total + student.newAverage;

    }, 0);


    let generalAverage = 0;

    if (mercyResults.length > 0) {

        generalAverage = totalAverage / mercyResults.length;

    }


    // طباعة التقرير
    let reportHTML = `
        <h4 class="mb-3">تقرير لجنة الرأفة</h4>
    `;

    if (mercyResults.length === 0) {

        reportHTML += `
            <p>لا يوجد طلاب مستحقون للجنة الرأفة.</p>
        `;

    } else {

        mercyResults.forEach(function(student) {

            reportHTML += `
                <div class="report-item">
                    <strong>اسم الطالب:</strong> ${escapeHTML(student.name)}
                    <br>
                    <strong>المتوسط قبل الرأفة:</strong>
                    ${student.oldAverage.toFixed(2)}
                    <br>
                    <strong>المتوسط بعد الرأفة:</strong>
                    ${student.newAverage.toFixed(2)}
                </div>
            `;

        });

    }

    reportHTML += `
        <div class="report-item">
            <strong>عدد الطلاب المستحقين:</strong>
            ${mercyResults.length}
            <br>
            <strong>المتوسط العام:</strong>
            ${generalAverage.toFixed(2)}
        </div>
    `;

    reportBox.innerHTML = reportHTML;

});


// حماية أسماء الطلاب عند عرضها في HTML
function escapeHTML(text) {

    return String(text).replace(/[&<>"']/g, function(character) {

        const characters = {
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#39;"
        };

        return characters[character];

    });

}