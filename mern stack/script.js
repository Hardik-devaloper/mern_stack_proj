// ==================== LANGUAGE ADD-ON (FINAL FIXED VERSION) ====================

let currentLang = localStorage.getItem("lang") || "en";

const langData = {
    en: {
        "Student Login": "Student Login",
        "Parent Login": "Parent Login",
        "Employee Login": "Employee Login",
        "Online Payment": "Online Payment",
        "Exit": "Exit",

        "View Profile": "View Profile",
        "View Marks": "View Marks",
        "View Attendance": "View Attendance",
        "View Backlogs": "View Backlogs",
        "Calculate CGPA": "Calculate CGPA",
        "Generate Hall Ticket": "Generate Hall Ticket",

        "Add Student": "Add Student",
        "Add Marks": "Add Marks",
        "Add Attendance": "Add Attendance",
        "View All Students": "View All Students",

        "View Ward Profile": "View Ward Profile",
        "View Ward Marks": "View Ward Marks",
        "View Ward Attendance": "View Ward Attendance",
        "View Ward Backlogs": "View Ward Backlogs",

        "Marks": "Marks",
        "Attendance": "Attendance",
        "Backlogs": "Backlogs"
    },

    te: {
        "Student Login": "విద్యార్థి లాగిన్",
        "Parent Login": "తల్లిదండ్రుల లాగిన్",
        "Employee Login": "ఉద్యోగి లాగిన్",
        "Online Payment": "ఆన్‌లైన్ చెల్లింపు",
        "Exit": "నిష్క్రమించు",

        "View Profile": "ప్రొఫైల్ చూడండి",
        "View Marks": "మార్కులు చూడండి",
        "View Attendance": "హాజరు చూడండి",
        "View Backlogs": "బ్యాక్లాగ్స్ చూడండి",
        "Calculate CGPA": "CGPA లెక్కించు",
        "Generate Hall Ticket": "హాల్ టికెట్ పొందండి",

        "Add Student": "విద్యార్థిని చేర్చండి",
        "Add Marks": "మార్కులు చేర్చండి",
        "Add Attendance": "హాజరు చేర్చండి",
        "View All Students": "అన్ని విద్యార్థులు చూడండి",

        "View Ward Profile": "విద్యార్థి వివరాలు",
        "View Ward Marks": "విద్యార్థి మార్కులు",
        "View Ward Attendance": "విద్యార్థి హాజరు",
        "View Ward Backlogs": "విద్యార్థి బ్యాక్లాగ్స్",

        "Marks": "మార్కులు",
        "Attendance": "హాజరు",
        "Backlogs": "బ్యాక్లాగ్స్"
    }
};

// CHANGE LANGUAGE
function changeLanguage() {
    const lang = document.getElementById("languageSelect").value;
    currentLang = lang;
    localStorage.setItem("lang", lang);

    applyTranslation();
}

// APPLY TRANSLATION (FIXED)
function applyTranslation() {

    const t = langData[currentLang];

    // FIX BUTTONS
    document.querySelectorAll("button").forEach(btn => {

        // Store original only once
        if (!btn.dataset.original) {
            btn.dataset.original = btn.textContent.trim();
        }

        const original = btn.dataset.original;

        // Always translate from original
        btn.textContent = t[original] || original;
    });

    // FIX HEADINGS
    document.querySelectorAll("h1, h2, h3").forEach(el => {

        if (!el.dataset.original) {
            el.dataset.original = el.textContent.trim();
        }

        const original = el.dataset.original;

        el.textContent = t[original] || original;
    });
}

    // BUTTONS (dynamic safe)
    document.querySelectorAll("button").forEach(btn => {

        if (!btn.dataset.original) {
            btn.dataset.original = btn.textContent.trim();
        }

        let key = btn.dataset.original;

        btn.textContent = t[key] || key;
    });

    // HEADINGS
    document.querySelectorAll("h1, h2, h3").forEach(el => {

        if (!el.dataset.original) {
            el.dataset.original = el.textContent.trim();
        }

        let key = el.dataset.original;

        el.textContent = t[key] || key;
    });
}

// LOAD LANGUAGE
window.addEventListener("DOMContentLoaded", () => {

    const savedLang = localStorage.getItem("lang") || "en";
    currentLang = savedLang;

    const langSelect = document.getElementById("languageSelect");
    if (langSelect) langSelect.value = savedLang;

    setTimeout(() => {
        applyTranslation();
    }, 300);
});
// CHANGE LANGUAGE
function changeLanguage() {
    const lang = document.getElementById("languageSelect").value;
    currentLang = lang;
    localStorage.setItem("lang", lang);

    // 🔥 FORCE FULL RESET + APPLY
    setTimeout(() => {
        applyTranslation();
    }, 100);
}

// TRANSLATE ALL BUTTONS + TEXT
function translatePage() {

    const t = langData[currentLang];

    // Translate buttons
    document.querySelectorAll("button").forEach(btn => {

        let text = btn.textContent.trim();

        if (t[text]) {
            btn.textContent = t[text];
        }

    });

    // Translate headings
    document.querySelectorAll("h2, h3").forEach(el => {

        let text = el.textContent.trim();

        if (t[text]) {
            el.textContent = t[text];
        }

    });
}

// APPLY ON LOAD
window.addEventListener("DOMContentLoaded", () => {

    const savedLang = localStorage.getItem("lang") || "en";

    currentLang = savedLang;

    const langSelect = document.getElementById("languageSelect");
    if (langSelect) langSelect.value = savedLang;

    setTimeout(() => {
        translatePage();
    }, 500);

});
// ==================== DATA STORES (In-Memory) ====================
let students = [
    { rollNo: "24B11AI426", password: "pass123", name: "John Doe", parentId: "PAR001", parentPassword: "parent123", email: "john@university.com", phone: "9876543210", semester: 3, branch: "AI & DS", profilePic: "https://via.placeholder.com/150/667eea/ffffff?text=JD" },
    { rollNo: "24B11CS101", password: "pass123", name: "Jane Smith", parentId: "PAR002", parentPassword: "parent456", email: "jane@university.com", phone: "9876543211", semester: 5, branch: "CSE", profilePic: "https://via.placeholder.com/150/667eea/ffffff?text=JS" }
];

let employees = [
    { empId: "EMP001", password: "emp123", name: "Prof. Ram", department: "CSE" }
];

let marksData = {
    "24B11AI426": {
        "sem1": { "Maths": 85, "Physics": 78, "Chemistry": 82, "Programming": 91 },
        "sem2": { "Maths": 88, "Data Structures": 75, "Digital Logic": 80, "English": 85 }
    },
    "24B11CS101": {
        "sem3": { "DBMS": 92, "OS": 88, "Computer Networks": 79, "OOPS": 95 }
    }
};

let attendanceData = {
    "24B11AI426": { "overall": 92, "subjects": { "Maths": 95, "Physics": 88, "Chemistry": 90, "Programming": 96 } },
    "24B11CS101": { "overall": 85, "subjects": { "DBMS": 80, "OS": 82, "Computer Networks": 90, "OOPS": 88 } }
};

let backlogsData = {
    "24B11AI426": ["None"],
    "24B11CS101": ["Mathematics-I (To be re-evaluated)"]
};

// ==================== GLOBAL VARIABLES ====================
let currentUser = null;
let currentUserType = null;

// Make functions globally available
window.showLoginForm = showLoginForm;
window.goBack = goBack;
window.logout = logout;
window.hideContent = hideContent;
window.handleExit = handleExit;
window.handleStudentMenu = handleStudentMenu;
window.handleParentMenu = handleParentMenu;
window.handleEmployeeMenu = handleEmployeeMenu;
window.handleImageUpload = handleImageUpload;
window.printHallTicket = printHallTicket;
window.downloadHallTicketAsPDF = downloadHallTicketAsPDF;

// ==================== UI NAVIGATION FUNCTIONS ====================
function showLoginForm(type) {
    console.log('Showing login form for:', type);
    document.getElementById('login-selection').classList.add('hidden');
    const formContainer = document.getElementById('login-form-container');
    formContainer.classList.remove('hidden');
    document.getElementById('menu-container').classList.add('hidden');
    document.getElementById('content-area').classList.add('hidden');

    document.getElementById('form-title').textContent = `${type.charAt(0).toUpperCase() + type.slice(1)} Login`;
    document.getElementById('login-form').dataset.type = type;
    document.getElementById('username').value = '';
    document.getElementById('password').value = '';
    
    if (type === 'student') {
        document.getElementById('username').placeholder = 'Roll No (e.g., 24B11AI426)';
    } else if (type === 'parent') {
        document.getElementById('username').placeholder = 'Parent ID (e.g., PAR001)';
    } else if (type === 'employee') {
        document.getElementById('username').placeholder = 'Employee ID (e.g., EMP001)';
    }
}

function goBack() {
    document.getElementById('login-selection').classList.remove('hidden');
    document.getElementById('login-form-container').classList.add('hidden');
    document.getElementById('menu-container').classList.add('hidden');
    document.getElementById('content-area').classList.add('hidden');
    currentUser = null;
}

function logout() {
    goBack();
}

function hideContent() {
    document.getElementById('content-area').classList.add('hidden');
    document.getElementById('menu-container').classList.remove('hidden');
}

function handleExit() {
    alert("Thank you for using the SRMS. Goodbye!");
}

// ==================== LOGIN HANDLING ====================
document.addEventListener('DOMContentLoaded', function() {
    console.log('Page loaded, attaching login form listener');
    const loginForm = document.getElementById('login-form');
    
    loginForm.addEventListener('submit', function(e) {
        e.preventDefault();
        console.log('Login form submitted');
        
        const type = this.dataset.type;
        const username = document.getElementById('username').value.trim();
        const password = document.getElementById('password').value.trim();

        console.log('Login attempt:', { type, username, password });

        let user = null;
        if (type === 'student') {
            user = students.find(s => s.rollNo === username && s.password === password);
            if (user) {
                currentUser = { type, id: username, data: user };
            }
        } else if (type === 'parent') {
            // Find student by parent ID
            const student = students.find(s => s.parentId === username && s.parentPassword === password);
            if (student) {
                // Store both parent info and the associated student data
                currentUser = { 
                    type: 'parent', 
                    id: username, 
                    data: {
                        parentId: username,
                        parentName: `Parent of ${student.name}`,
                        student: student  // Store the full student data
                    }
                };
                user = student; // For validation
            }
        } else if (type === 'employee') {
            user = employees.find(e => e.empId === username && e.password === password);
            if (user) {
                currentUser = { type, id: username, data: user };
            }
        }

        if (user) {
            console.log('Login successful:', currentUser);
            currentUserType = type;
            showMenu();
        } else {
            console.log('Login failed');
            alert('Invalid Credentials! Try:\nStudent: 24B11AI426 / pass123\nParent: PAR001 / parent123\nEmployee: EMP001 / emp123');
        }
    });
});

// ==================== SHOW MENU BASED ON USER TYPE ====================
function showMenu() {
    console.log('Showing menu for:', currentUser);
    document.getElementById('login-form-container').classList.add('hidden');
    const menuContainer = document.getElementById('menu-container');
    menuContainer.classList.remove('hidden');
    document.getElementById('content-area').classList.add('hidden');

    const menuOptionsDiv = document.getElementById('menu-options');
    menuOptionsDiv.innerHTML = '';

    if (currentUser.type === 'student') {
        document.getElementById('menu-title').textContent = `🎓 STUDENT MENU (${currentUser.data.name})`;
        const options = ['View Profile', 'View Marks', 'View Attendance', 'View Backlogs', 'Calculate CGPA', 'Generate Hall Ticket'];
        options.forEach(opt => {
            const btn = document.createElement('button');
            btn.textContent = opt;
            btn.onclick = () => handleStudentMenu(opt);
            menuOptionsDiv.appendChild(btn);
        });
    } else if (currentUser.type === 'parent') {
        const studentName = currentUser.data.student.name;
        document.getElementById('menu-title').textContent = `👪 PARENT MENU (Viewing: ${studentName})`;
        const options = ['View Ward Profile', 'View Ward Marks', 'View Ward Attendance', 'View Ward Backlogs'];
        options.forEach(opt => {
            const btn = document.createElement('button');
            btn.textContent = opt;
            btn.onclick = () => handleParentMenu(opt);
            menuOptionsDiv.appendChild(btn);
        });
    } else if (currentUser.type === 'employee') {
        document.getElementById('menu-title').textContent = `👨‍🏫 EMPLOYEE MENU (${currentUser.data.name})`;
        const options = ['Add Student', 'Add Marks', 'Add Attendance', 'View All Students'];
        options.forEach(opt => {
            const btn = document.createElement('button');
            btn.textContent = opt;
            btn.onclick = () => handleEmployeeMenu(opt);
            menuOptionsDiv.appendChild(btn);
            applyTranslation();
        });
    }
}

// ==================== PROFILE IMAGE UPLOAD FUNCTION ====================
function handleImageUpload(event, rollNo) {
    const file = event.target.files[0];
    if (file) {
        const reader = new FileReader();
        reader.onload = function(e) {
            // Find the student and update their profile picture
            const student = students.find(s => s.rollNo === rollNo);
            if (student) {
                student.profilePic = e.target.result;
                
                // Update the displayed image
                const profileImg = document.getElementById('profile-image');
                if (profileImg) {
                    profileImg.src = e.target.result;
                }
                
                // Show success message
                showNotification('Profile picture updated successfully!', 'success');
            }
        };
        reader.readAsDataURL(file);
    }
}

// ==================== NOTIFICATION FUNCTION ====================
function showNotification(message, type) {
    const notification = document.createElement('div');
    notification.className = type === 'success' ? 'success-message' : 'error-message';
    notification.textContent = message;
    notification.style.position = 'fixed';
    notification.style.top = '20px';
    notification.style.right = '20px';
    notification.style.zIndex = '1000';
    notification.style.padding = '15px 25px';
    notification.style.borderRadius = '8px';
    notification.style.animation = 'slideIn 0.3s ease';
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.remove();
    }, 3000);
}

// ==================== STUDENT MENU HANDLERS ====================
function handleStudentMenu(option) {
    const studentData = students.find(s => s.rollNo === currentUser.id);
    if (!studentData) return;

    let title = option;
    let content = '';

    if (option === 'View Profile') {
        title = '👤 Student Profile';
        content = `
            <div style="text-align: center;">
                <div style="position: relative; display: inline-block;">
                    <img src="${studentData.profilePic}" alt="Profile" id="profile-image" class="profile-img" 
                         onerror="this.src='https://via.placeholder.com/150/667eea/ffffff?text=User'">
                    <label for="profile-upload" class="upload-btn" style="
                        position: absolute;
                        bottom: 10px;
                        right: 10px;
                        background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
                        color: white;
                        width: 40px;
                        height: 40px;
                        border-radius: 50%;
                        display: flex;
                        align-items: center;
                        justify-content: center;
                        cursor: pointer;
                        border: 3px solid white;
                        box-shadow: 0 2px 10px rgba(0,0,0,0.2);
                        transition: all 0.3s ease;
                    ">
                        📷
                    </label>
                    <input type="file" id="profile-upload" accept="image/*" style="display: none;" onchange="handleImageUpload(event, '${studentData.rollNo}')">
                </div>
                <p style="color: #718096; font-size: 0.9em; margin-top: 5px;">Click camera icon to change photo</p>
            </div>
            <div style="background: #f7fafc; padding: 20px; border-radius: 12px; margin-top: 20px;">
                <p><strong>Roll No:</strong> ${studentData.rollNo}</p>
                <p><strong>Name:</strong> ${studentData.name}</p>
                <p><strong>Branch:</strong> ${studentData.branch}</p>
                <p><strong>Semester:</strong> ${studentData.semester}</p>
                <p><strong>Email:</strong> ${studentData.email}</p>
                <p><strong>Phone:</strong> ${studentData.phone}</p>
                <p><strong>Parent ID:</strong> ${studentData.parentId}</p>
            </div>
        `;
    } else if (option === 'View Marks') {
        title = '📊 Marks';
        const marks = marksData[studentData.rollNo] || {};
        let table = '<table><tr><th>Semester</th><th>Subject</th><th>Marks</th></tr>';
        for (let sem in marks) {
            for (let sub in marks[sem]) {
                table += `<tr><td>${sem}</td><td>${sub}</td><td>${marks[sem][sub]}</td></tr>`;
            }
        }
        table += '</table>';
        content = table || '<p>No marks found.</p>';
    } else if (option === 'View Attendance') {
        title = '📋 Attendance';
        const att = attendanceData[studentData.rollNo] || { overall: 0, subjects: {} };
        let table = `<p><strong>Overall Attendance:</strong> ${att.overall}%</p><table><tr><th>Subject</th><th>Attendance %</th></tr>`;
        for (let sub in att.subjects) {
            table += `<tr><td>${sub}</td><td>${att.subjects[sub]}%</td></tr>`;
        }
        table += '</table>';
        content = table;
    } else if (option === 'View Backlogs') {
        title = '⚠️ Backlogs';
        const backs = backlogsData[studentData.rollNo] || ['None'];
        content = `<ul>${backs.map(b => `<li>${b}</li>`).join('')}</ul>`;
    } else if (option === 'Calculate CGPA') {
        title = '🧮 CGPA';
        const marks = marksData[studentData.rollNo] || {};
        let total = 0, count = 0;
        for (let sem in marks) {
            for (let sub in marks[sem]) {
                total += marks[sem][sub];
                count++;
            }
        }
        const percentage = count > 0 ? (total / count) : 0;
        const cgpa = (percentage / 9.5).toFixed(2);
        content = `<p>Your estimated CGPA is: <strong>${cgpa}</strong> (based on ${count} subjects)</p>`;
    } else if (option === 'Generate Hall Ticket') {
        title = '🎫 Hall Ticket';
        content = generateHallTicket(studentData);
    }

    showContent(title, content);
}

// ==================== PARENT MENU HANDLERS ====================
function handleParentMenu(option) {
    console.log('Parent menu option:', option);
    console.log('Current user data:', currentUser);
    
    // Get the student data from currentUser
    const studentData = currentUser.data.student;
    if (!studentData) {
        console.error('No student data found for parent');
        alert('Error: Could not find student data');
        return;
    }

    let title = option;
    let content = '';

    if (option === 'View Ward Profile') {
        title = '👪 Ward Profile';
        content = `
            <div style="text-align: center;">
                <img src="${studentData.profilePic}" alt="Profile" class="profile-img" 
                     onerror="this.src='https://via.placeholder.com/150/667eea/ffffff?text=User'">
                <h3 style="color: #667eea; margin: 10px 0;">${studentData.name}</h3>
            </div>
            <div style="background: #f7fafc; padding: 20px; border-radius: 12px; margin-top: 20px;">
                <p><strong>Roll No:</strong> ${studentData.rollNo}</p>
                <p><strong>Name:</strong> ${studentData.name}</p>
                <p><strong>Branch:</strong> ${studentData.branch}</p>
                <p><strong>Semester:</strong> ${studentData.semester}</p>
                <p><strong>Email:</strong> ${studentData.email}</p>
                <p><strong>Phone:</strong> ${studentData.phone}</p>
                <p><strong>Parent ID:</strong> ${studentData.parentId}</p>
            </div>
        `;
    } else if (option === 'View Ward Marks') {
        title = '📊 Ward Marks';
        const marks = marksData[studentData.rollNo] || {};
        let table = '<table><tr><th>Semester</th><th>Subject</th><th>Marks</th></tr>';
        for (let sem in marks) {
            for (let sub in marks[sem]) {
                table += `<tr><td>${sem}</td><td>${sub}</td><td>${marks[sem][sub]}</td></tr>`;
            }
        }
        table += '</table>';
        content = table || '<p>No marks found.</p>';
    } else if (option === 'View Ward Attendance') {
        title = '📋 Ward Attendance';
        const att = attendanceData[studentData.rollNo] || { overall: 0, subjects: {} };
        let table = `<p><strong>Overall Attendance:</strong> ${att.overall}%</p><table><tr><th>Subject</th><th>Attendance %</th></tr>`;
        for (let sub in att.subjects) {
            table += `<tr><td>${sub}</td><td>${att.subjects[sub]}%</td></tr>`;
        }
        table += '</table>';
        content = table;
    } else if (option === 'View Ward Backlogs') {
        title = '⚠️ Ward Backlogs';
        const backs = backlogsData[studentData.rollNo] || ['None'];
        content = `<ul>${backs.map(b => `<li>${b}</li>`).join('')}</ul>`;
    }

    showContent(title, content);
}

// ==================== EMPLOYEE MENU HANDLERS ====================
function handleEmployeeMenu(option) {
    let title = option;
    let content = '';

    if (option === 'Add Student') {
        title = '➕ Add New Student';
        content = `
            <form id="add-student-form">
                <label>Roll No:</label><input type="text" id="new-roll" required>
                <label>Password:</label><input type="text" id="new-pass" value="pass123">
                <label>Name:</label><input type="text" id="new-name" required>
                <label>Parent ID:</label><input type="text" id="new-parent-id" required>
                <label>Parent Password:</label><input type="text" id="new-parent-pass" value="parent123">
                <label>Email:</label><input type="email" id="new-email" required>
                <label>Phone:</label><input type="text" id="new-phone" required>
                <label>Semester:</label><input type="number" id="new-sem" required>
                <label>Branch:</label><input type="text" id="new-branch" required>
                <label>Profile Pic URL:</label><input type="text" id="new-pic" value="https://via.placeholder.com/150/667eea/ffffff?text=New">
                <button type="submit">Add Student</button>
            </form>
        `;
    } else if (option === 'Add Marks') {
        title = '📝 Add Marks';
        content = `
            <form id="add-marks-form">
                <label>Roll No:</label><input type="text" id="marks-roll" required>
                <label>Semester (e.g., sem3):</label><input type="text" id="marks-sem" required>
                <label>Subject:</label><input type="text" id="marks-sub" required>
                <label>Marks:</label><input type="number" id="marks-value" min="0" max="100" required>
                <button type="submit">Add/Update Marks</button>
            </form>
        `;
    } else if (option === 'Add Attendance') {
        title = '📅 Add Attendance';
        content = `
            <form id="add-attendance-form">
                <label>Roll No:</label><input type="text" id="att-roll" required>
                <label>Overall % (optional):</label><input type="number" id="att-overall" min="0" max="100">
                <label>Subject:</label><input type="text" id="att-sub" required>
                <label>Subject Attendance %:</label><input type="number" id="att-percent" min="0" max="100" required>
                <button type="submit">Add/Update Attendance</button>
            </form>
        `;
    } else if (option === 'View All Students') {
        title = '📋 All Students';
        let table = '<table><tr><th>Roll No</th><th>Name</th><th>Branch</th><th>Sem</th><th>Parent ID</th><th>Photo</th></tr>';
        students.forEach(s => {
            table += `<tr>
                <td>${s.rollNo}</td>
                <td>${s.name}</td>
                <td>${s.branch}</td>
                <td>${s.semester}</td>
                <td>${s.parentId}</td>
                <td><img src="${s.profilePic}" style="width:40px; height:40px; border-radius:50%; object-fit:cover;" onerror="this.src='https://via.placeholder.com/40/667eea/ffffff?text=U'"></td>
            </tr>`;
        });
        table += '</table>';
        content = table;
    }

    showContent(title, content);
}

// ==================== HELPER: Show Content Area ====================
function showContent(title, htmlContent) {
    document.getElementById('menu-container').classList.add('hidden');
    const contentArea = document.getElementById('content-area');
    contentArea.classList.remove('hidden');
    document.getElementById('content-title').textContent = title;
    document.getElementById('content-body').innerHTML = htmlContent;

    if (title === '➕ Add New Student') {
        document.getElementById('add-student-form').addEventListener('submit', function(e) {
            e.preventDefault();
            const newStudent = {
                rollNo: document.getElementById('new-roll').value,
                password: document.getElementById('new-pass').value,
                name: document.getElementById('new-name').value,
                parentId: document.getElementById('new-parent-id').value,
                parentPassword: document.getElementById('new-parent-pass').value,
                email: document.getElementById('new-email').value,
                phone: document.getElementById('new-phone').value,
                semester: parseInt(document.getElementById('new-sem').value),
                branch: document.getElementById('new-branch').value,
                profilePic: document.getElementById('new-pic').value
            };
            students.push(newStudent);
            marksData[newStudent.rollNo] = marksData[newStudent.rollNo] || {};
            attendanceData[newStudent.rollNo] = attendanceData[newStudent.rollNo] || { overall: 0, subjects: {} };
            backlogsData[newStudent.rollNo] = backlogsData[newStudent.rollNo] || ['None'];
            alert(`Student ${newStudent.name} added successfully!`);
            hideContent();
        });
    } else if (title === '📝 Add Marks') {
        document.getElementById('add-marks-form').addEventListener('submit', function(e) {
            e.preventDefault();
            const roll = document.getElementById('marks-roll').value;
            const sem = document.getElementById('marks-sem').value;
            const sub = document.getElementById('marks-sub').value;
            const marks = parseInt(document.getElementById('marks-value').value);
            if (!marksData[roll]) marksData[roll] = {};
            if (!marksData[roll][sem]) marksData[roll][sem] = {};
            marksData[roll][sem][sub] = marks;
            alert(`Marks added for ${roll} in ${sem} - ${sub}: ${marks}`);
            hideContent();
        });
    } else if (title === '📅 Add Attendance') {
        document.getElementById('add-attendance-form').addEventListener('submit', function(e) {
            e.preventDefault();
            const roll = document.getElementById('att-roll').value;
            const overall = document.getElementById('att-overall').value;
            const sub = document.getElementById('att-sub').value;
            const percent = parseInt(document.getElementById('att-percent').value);
            if (!attendanceData[roll]) attendanceData[roll] = { overall: 0, sn   ubjects: {} };
            if (overall) attendanceData[roll].overall = parseInt(overall);
            attendanceData[roll].subjects[sub] = percent;
            alert(`Attendance updated for ${roll} - ${sub}: ${percent}%`);
            hideContent();
            applyTranslation();
        });
    }
}

// ==================== HALL TICKET GENERATOR ====================
function generateHallTicket(student) {
    const currentYear = new Date().getFullYear();
    const examMonth = "NOV/DEC " + currentYear;
    
    const ticketId = 'hall-ticket-' + Date.now();
    
    const html = `
        <div class="hall-ticket" id="${ticketId}">
            <h3>🎓 ADITYA UNIVERSITY</h3>
            <h4>HALL TICKET ${examMonth}</h4>
            <hr style="border: 1px solid rgba(255,255,255,0.3); margin: 20px 0;">
            <div style="text-align: left; padding: 20px;">
                <p><strong>Roll No:</strong> ${student.rollNo}</p>
                <p><strong>Name:</strong> ${student.name}</p>
                <p><strong>Branch:</strong> ${student.branch}</p>
                <p><strong>Semester:</strong> ${student.semester}</p>
                <p><strong>Exam Date:</strong> 15-12-2024 to 30-12-2024</p>
            </div>
            <table style="width:100%; margin:20px 0; background:rgba(255,255,255,0.1);">
                <tr><th>Subject</th><th>Date</th><th>Time</th></tr>
                <tr><td>Mathematics</td><td>16-12-2024</td><td>09:30 AM</td></tr>
                <tr><td>Physics</td><td>18-12-2024</td><td>09:30 AM</td></tr>
                <tr><td>Programming</td><td>20-12-2024</td><td>09:30 AM</td></tr>
            </table>
            <div style="margin-top: 30px;">
                <p>_________________________________</p>
                <p><strong>Signature:</strong> __________________ (Student)</p>
                <p><em>This is a computer-generated hall ticket. No signature required.</em></p>
            </div>
        </div>
        <div style="display: flex; gap: 10px; margin-top: 20px;">
            <button onclick="downloadHallTicketAsPDF('${ticketId}', '${student.rollNo}')" class="btn-primary" style="flex:1;">📥 Download PDF</button>
            <button onclick="printHallTicket('${ticketId}')" class="btn-secondary" style="flex:1;">🖨️ Print</button>
        </div>
    `;
    return html;
}

// ==================== PDF GENERATION FUNCTIONS ====================
function printHallTicket(ticketId) {
    const ticketContent = document.getElementById(ticketId).innerHTML;
    const printWindow = window.open('', '_blank');
    printWindow.document.write(`
        <html>
            <head>
                <title>Hall Ticket - Aditya University</title>
                <style>
                    body { 
                        font-family: 'Segoe UI', Arial, sans-serif; 
                        padding: 40px;
                        background: white;
                    }
                    .hall-ticket {
                        max-width: 800px;
                        margin: 0 auto;
                        padding: 30px;
                        border: 3px double #667eea;
                        border-radius: 15px;
                        background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
                        color: white;
                    }
                    h3 { font-size: 2em; text-align: center; }
                    h4 { font-size: 1.3em; text-align: center; }
                    table { 
                        width: 100%; 
                        border-collapse: collapse; 
                        margin: 20px 0;
                        background: rgba(255,255,255,0.1);
                    }
                    th, td { 
                        border: 1px solid rgba(255,255,255,0.3); 
                        padding: 12px; 
                        text-align: left;
                    }
                    th { background: rgba(0,0,0,0.2); }
                    hr { border: 1px solid rgba(255,255,255,0.3); }
                </style>
            </head>
            <body>
                <div class="hall-ticket">
                    ${ticketContent}
                </div>
                <script>
                    window.onload = function() { window.print(); window.close(); }
                </script>
            </body>
        </html>
    `);
    printWindow.document.close();
}

function downloadHallTicketAsPDF(ticketId, rollNo) {
    const ticketContent = document.getElementById(ticketId).innerHTML;
    const printWindow = window.open('', '_blank');
    printWindow.document.write(`
        <html>
            <head>
                <title>Hall Ticket - ${rollNo}</title>
                <style>
                    body { 
                        font-family: 'Segoe UI', Arial, sans-serif; 
                        padding: 40px;
                        background: white;
                    }
                    .hall-ticket {
                        max-width: 800px;
                        margin: 0 auto;
                        padding: 30px;
                        border: 3px double #667eea;
                        border-radius: 15px;
                        background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
                        color: white;
                    }
                    h3 { font-size: 2em; text-align: center; margin-bottom: 10px; }
                    h4 { font-size: 1.3em; text-align: center; margin-bottom: 20px; }
                    table { 
                        width: 100%; 
                        border-collapse: collapse; 
                        margin: 20px 0;
                        background: rgba(255,255,255,0.1);
                    }
                    th, td { 
                        border: 1px solid rgba(255,255,255,0.3); 
                        padding: 12px; 
                        text-align: left;
                    }
                    th { background: rgba(0,0,0,0.2); }
                    hr { border: 1px solid rgba(255,255,255,0.3); margin: 20px 0; }
                    p { margin: 10px 0; }
                </style>
            </head>
            <body>
                <div class="hall-ticket">
                    ${ticketContent}
                </div>
                <script>
                    window.onload = function() { 
                        window.print(); 
                        setTimeout(function() { window.close(); }, 1000);
                    }
                </script>
            </body>
        </html>
    `);
    printWindow.document.close();
}