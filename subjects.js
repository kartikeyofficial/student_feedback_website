// 1. Define the Nested Subject Data Structure
const subjectsData = {
  // Key: Course (e.g., "CS")
  CSE: {
    // Nested Key: Semester (e.g., "3")
    1: [
      ["Eng Chemistry", "Engineering Chemistry(BAS102)"],
      ["Eng Maths 1", "Engineering Mathematics I(BAS103)"],
      ["Eng Electronics", "Fundamentals of Electronics Engineering(BEC101)"],
      ["Eng Mechanical", "Fundamentals of Mechanical Engineering(BME101)"],
      ["Eng Soft Skill", "Soft Skill(BAS105)"],
      ["Eng Chemistry LAB", "Engineering Chemistry LAB(BAS152)"],
      ["Eng Electronics LAB", "Basic Electronics Engineering LAB(BEC151)"],
      ["English Language LAB", "English Language Lab(BAS155)"],
      ["Workshop", "Workshop Practice LAB(BWS151)"],
    ],
    2: [
      ["Eng Physics", "Engineering Physics(BAS201)"],
      ["Eng Maths 2", "Engineering Mathematics II(BAS203)"],
      ["Eng Electrical", "Fundamentals of Electrical Engineering(BEE201)"],
      ["PPS", "Programming for Problem Solving(BCS201)"],
      ["Environment", "Environment and Ecology(BAs204)"],
      ["Eng Physics LAB", "Engineering Physics LAB(BAS251)"],
      ["Eng Electrical LAB", "Basic Electrical Engineering LAB(BEE251)"],
      ["PPS LAB", "Programming for Problem Solving(BCS251)"],
      ["Graphics LAB", "Engineering Graphics & Design LAB(BCE251)"],
    ],
    3: [
      ["Data Structures", "Data Structures"],
      ["Digital Electronics", "Digital Electronics"],
    ],
    4: [
      ["OS", "Operating Systems"],
      ["DBMS", "Database Management Systems"],
    ],
    5: [
      ["CN", "Computer Networks"],
      ["TOC", "Theory of Computation"],
    ],
    6: [
      ["ML", "Machine Learning"],
      ["Web Tech", "Web Technology"],
    ],
    7: [
      ["Cloud", "Cloud Computing"],
      ["AI", "Artificial Intelligence"],
    ],
    8: [
      ["Project", "Major Project"],
      ["Elective 5", "Program Elective V"],
    ],
  },
  AIML: {
    1: [
      ["Eng Physics", "Engineering Physics"],
      ["Eng Maths 1", "Engineering Mathematics I"],
    ],
    2: [
      ["Eng Chemistry", "Engineering Chemistry"],
      ["Programming 1", "Introduction to Programming"],
    ],
    3: [
      ["Data Structures", "Data Structures"],
      ["Digital Electronics", "Digital Electronics"],
    ],
    4: [
      ["OS", "Operating Systems"],
      ["DBMS", "Database Management Systems"],
    ],
    5: [
      ["CN", "Computer Networks"],
      ["TOC", "Theory of Computation"],
    ],
    6: [
      ["ML", "Machine Learning"],
      ["Web Tech", "Web Technology"],
    ],
    7: [
      ["Cloud", "Cloud Computing"],
      ["AI", "Artificial Intelligence"],
    ],
    8: [
      ["Project", "Major Project"],
      ["Elective 5", "Program Elective V"],
    ],
  },
  CyberSecurity: {
    1: [
      ["Eng Physics", "Engineering Physics"],
      ["Eng Maths 1", "Engineering Mathematics I"],
    ],
    2: [
      ["Eng Chemistry", "Engineering Chemistry"],
      ["Programming 1", "Introduction to Programming"],
    ],
    3: [
      ["Data Structures", "Data Structures"],
      ["Digital Electronics", "Digital Electronics"],
    ],
    4: [
      ["OS", "Operating Systems"],
      ["DBMS", "Database Management Systems"],
    ],
    5: [
      ["CN", "Computer Networks"],
      ["TOC", "Theory of Computation"],
    ],
    6: [
      ["ML", "Machine Learning"],
      ["Web Tech", "Web Technology"],
    ],
    7: [
      ["Cloud", "Cloud Computing"],
      ["AI", "Artificial Intelligence"],
    ],
    8: [
      ["Project", "Major Project"],
      ["Elective 5", "Program Elective V"],
    ],
  },
  // Add more courses here
};

// Available semesters for all courses
const allSemesters = [1, 2, 3, 4, 5, 6, 7, 8];

// 2. Get references to the select elements
const courseSelect = document.getElementById("course");
const semesterSelect = document.getElementById("semester");
const subjectSelect = document.getElementById("subject");

// --- HELPER FUNCTION TO CLEAR AND POPULATE DROPDOWN ---
function updateDropdown(element, optionsArray, defaultText) {
  element.innerHTML = `<option value="">-- ${defaultText} --</option>`;
  if (optionsArray.length === 0) {
    element.disabled = true;
    return;
  }

  element.disabled = false;
  optionsArray.forEach((optionData) => {
    // Check if optionData is a simple value (for Semester) or [value, text] (for Subject)
    const [value, text] = Array.isArray(optionData)
      ? optionData
      : [optionData, optionData];
    const option = document.createElement("option");
    option.value = value;
    option.textContent = text;
    element.appendChild(option);
  });
}

// --- EVENT LISTENER 1: COURSE CHANGE ---
courseSelect.addEventListener("change", function () {
  const selectedCourse = this.value;

  // Reset Subject dropdown
  updateDropdown(subjectSelect, [], "Select a Semester First");

  if (selectedCourse === "") {
    // Reset Semester dropdown
    updateDropdown(semesterSelect, [], "Select a Course First");
    return;
  }

  // 1. Populate the Semester dropdown (1 to 8)
  updateDropdown(semesterSelect, allSemesters, "Select a Semester");
});

// --- EVENT LISTENER 2: SEMESTER CHANGE ---
semesterSelect.addEventListener("change", function () {
  const selectedCourse = courseSelect.value;
  const selectedSemester = this.value;

  // Reset Subject dropdown
  updateDropdown(subjectSelect, [], "Select a Subject");

  if (selectedSemester === "" || selectedCourse === "") {
    return;
  }

  // Get subjects for the selected course and semester
  // Use optional chaining (?) to safely access nested properties
  const subjects = subjectsData[selectedCourse]?.[selectedSemester] || [];

  // 2. Populate the Subject dropdown
  updateDropdown(subjectSelect, subjects, "Select a Subject");
});
