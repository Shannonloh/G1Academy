const courses = [
  { 
    code: "CS1102S",
    name: "Computer Organization & Architecture",
    date: "20 September 2025",
    tags: ["Hardware", "Architecture", "Fundamentals"],
    img: "images/cs1102s.jpg"
  },
  { 
    code: "CS1103S",
    name: "Data Structures & Algorithms",
    date: "29 September 2025",
    tags: ["Data Structures", "Algorithms", "Programming"],
    img: "images/cs1103s.jpg"
  },
  { 
    code: "CS1101S",
    name: "Programming Methodology",
    date: "17 September 2025",
    tags: ["Programming", "Fundamentals"],
    img: "images/cs1101s.jpg"
  },
  { 
    code: "CS2106",
    name: "Introduction to Operating Systems",
    date: "15 September 2025",
    tags: ["OS", "Systems"],
    img: "images/cs2106.jpg"
  },
  { 
    code: "CS2107",
    name: "Introduction to Information Security",
    date: "12 September 2025",
    tags: ["Security", "Web"],
    img: "images/cs2107.jpg"
  },
  { 
    code: "CS2104",
    name: "Programming Languages",
    date: "10 September 2025",
    tags: ["Languages", "Design"],
    img: "images/cs2104.jpg"
  },
  { 
    code: "CS3230",
    name: "Design and Analysis of Algorithms",
    date: "5 September 2025",
    tags: ["Algorithms", "Problem Solving"],
    img: "images/cs3230.jpg"
  },
  { 
    code: "CS3247",
    name: "Game Development",
    date: "1 September 2025",
    tags: ["Game", "Development"],
    img: "images/cs3247.jpg"
  },
  { 
    code: "CS3263",
    name: "Foundations of Artificial Intelligence",
    date: "28 August 2025",
    tags: ["AI", "Machine Learning"],
    img: "images/cs3263.jpg"
  }
];

const courseListDiv = document.getElementById("courseList");
const searchBox = document.getElementById("search-box");
const filterDropdown = document.getElementById("filter-dropdown");

let activeTag = "All";

// Auto-fill dropdown with unique tags
function populateDropdown() {
  const uniqueTags = new Set();
  courses.forEach(course => course.tags.forEach(tag => uniqueTags.add(tag)));

  // Add "All" option at the top
  const allOption = document.createElement("option");
  allOption.value = "All";
  allOption.textContent = "All";
  filterDropdown.appendChild(allOption);

  uniqueTags.forEach(tag => {
    const option = document.createElement("option");
    option.value = tag;
    option.textContent = tag;
    filterDropdown.appendChild(option);
  });
}

// Display courses
function displayCourses(list) {
  courseListDiv.innerHTML = "";
  
  if (list.length === 0) {
    courseListDiv.innerHTML = "<p>No courses found.</p>";
    return;
  }

  list.forEach(course => {
    const card = document.createElement("div");
    card.className = "course-card";
    
    const imgSrc = course.img || "images/default.jpg";
    const courseName = course.name || "";
    const courseCode = course.code || "";
    const courseDate = course.date || "";
    const courseTags = (course.tags || []).map(tag => `<span>${tag}</span>`).join("");

    card.innerHTML = `
     <a href="course_deatils/${courseCode.toLowerCase()}.html" target="_blank">
        <img src="${imgSrc}" alt="${courseName}">
        <div class="course-content">
          <div class="course-date">${courseDate}</div>
          <h2>${courseCode} - ${courseName}</h2>
          <div class="tags">${courseTags}</div>
        </div>
      </a>
    `;
    
    courseListDiv.appendChild(card);
  });
}

// Filter courses by search box and dropdown box
function filterCourses() {
  const query = searchBox.value.toLowerCase().trim();
  let filtered = courses.filter(course => {
    const combinedText = ((course.name || "") + " " + (course.code || "") + " " + ((course.tags || []).join(" "))).toLowerCase();
    return combinedText.includes(query);
  });

  if (activeTag !== "All") {
    filtered = filtered.filter(course => 
      (course.tags || []).some(tag => tag.toLowerCase() === activeTag.toLowerCase())
    );
  }

  displayCourses(filtered);
}

// Initialize
populateDropdown();
displayCourses(courses);

// Event listeners
searchBox.addEventListener("input", filterCourses);
filterDropdown.addEventListener("change", () => {
  activeTag = filterDropdown.value;
  filterCourses();
});
