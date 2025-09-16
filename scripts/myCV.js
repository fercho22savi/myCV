// Get references to DOM elements
const formSection = document.getElementById('formSection');
const btnPersonal = document.getElementById('btnPersonal');
const btnEmployment = document.getElementById('btnEmployment');
const btnEducation = document.getElementById('btnEducation');
const btnSkills = document.getElementById('btnSkills');
const btnLanguages = document.getElementById('btnLanguages');

// Function to clear active class from all buttons
function clearActive() {
  document.querySelectorAll('.menu button').forEach(btn => btn.classList.remove('active'));
}
// Functions to load different forms
function loadPersonalForm() {
  formSection.innerHTML = `
    <h2><i class="fa-solid fa-user"></i> Personal Details</h2>
    <p class="hint"><i class="fa-solid fa-lightbulb"></i> Adding your phone and email increases recruiter feedback by 64%.</p>
    <form id="personalForm">
      <div class="row">
        <div class="col">
          <label for="firstName"><i class="fa-solid fa-user"></i> First Name</label>
          <input type="text" id="firstName" />
        </div>
        <div class="col">
          <label for="lastName"><i class="fa-solid fa-user"></i> Last Name</label>
          <input type="text" id="lastName" />
        </div>
      </div>
      <div class="row">
        <div class="col">
          <label for="email"><i class="fa-solid fa-envelope"></i> Email*</label>
          <input type="email" id="email" required />
        </div>
        <div class="col">
          <label for="phone"><i class="fa-solid fa-phone"></i> Phone</label>
          <input type="tel" id="phone" />
        </div>
      </div>
      <div class="form-group">
        <label for="address"><i class="fa-solid fa-location-dot"></i> Address</label>
        <input type="text" id="address" />
      </div>
      <button class="btn-primary" type="submit"><i class="fa-solid fa-arrow-right"></i> Next</button>
    </form>
  `;
}
// Employment Form
function loadEmploymentForm() {
  formSection.innerHTML = `
    <h2><i class="fa-solid fa-briefcase"></i> Employment History</h2>
    <p class="hint"><i class="fa-solid fa-lightbulb"></i> List your relevant work experience, starting with the most recent.</p>
    <form id="employmentForm">
      <div class="form-group">
        <label for="company"><i class="fa-solid fa-building"></i> Company Name</label>
        <input type="text" id="company" placeholder="Enter company name" />
      </div>
      <div class="row">
        <div class="col">
          <label for="jobTitle"><i class="fa-solid fa-briefcase"></i> Job Title</label>
          <input type="text" id="jobTitle" placeholder="Your position" />
        </div>
        <div class="col">
          <label for="location"><i class="fa-solid fa-location-dot"></i> Location</label>
          <input type="text" id="location" placeholder="City, Country" />
        </div>
      </div>
      <div class="row">
        <div class="col">
          <label for="startDate"><i class="fa-solid fa-calendar"></i> Start Date</label>
          <input type="date" id="startDate" />
        </div>
        <div class="col">
          <label for="endDate"><i class="fa-solid fa-calendar"></i> End Date</label>
          <input type="date" id="endDate" />
        </div>
      </div>
      <div class="form-group">
        <label for="description"><i class="fa-solid fa-align-left"></i> Job Description</label>
        <input type="text" id="description" placeholder="Describe your responsibilities" />
      </div>
      <button class="btn-primary" type="submit"><i class="fa-solid fa-plus"></i> Add Another Job</button>
    </form>
  `;
}
// Education Form
function loadEducationForm() {
  formSection.innerHTML = `
    <h2><i class="fa-solid fa-graduation-cap"></i> Education</h2>
    <form id="educationForm">
      <div class="form-group">
        <label for="school"><i class="fa-solid fa-school"></i> School/University</label>
        <input type="text" id="school" placeholder="Enter school name" />
      </div>
      <div class="form-group">
        <label for="degree"><i class="fa-solid fa-certificate"></i> Degree</label>
        <input type="text" id="degree" placeholder="Your degree" />
      </div>
      <div class="row">
        <div class="col">
          <label for="startEdu"><i class="fa-solid fa-calendar"></i> Start Date</label>
          <input type="date" id="startEdu" />
        </div>
        <div class="col">
          <label for="endEdu"><i class="fa-solid fa-calendar"></i> End Date</label>
          <input type="date" id="endEdu" />
        </div>
      </div>
      <button class="btn-primary" type="submit"><i class="fa-solid fa-plus"></i> Add Another Education</button>
    </form>
  `;
}
// Skills Form
function loadSkillsForm() {
  formSection.innerHTML = `
    <h2><i class="fa-solid fa-star"></i> Skills</h2>
    <form id="skillsForm">
      <div class="form-group">
        <label for="skill"><i class="fa-solid fa-star"></i> Skill</label>
        <input type="text" id="skill" placeholder="Enter a skill" />
      </div>
      <button class="btn-primary" type="submit"><i class="fa-solid fa-plus"></i> Add Skill</button>
    </form>
    <div class="skills-container" id="skillsContainer"></div>
  `;

  const skillsForm = document.getElementById('skillsForm');
  const skillsContainer = document.getElementById('skillsContainer');
  // Handle skill addition
  skillsForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const skillInput = document.getElementById('skill');
    const skillValue = skillInput.value.trim();
    // Only add non-empty skills
    if(skillValue !== "") {
      const card = document.createElement('div');
      card.classList.add('skill-card');
      card.innerHTML = `<i class="fa-solid fa-check"></i> ${skillValue} <span class="remove-skill"><i class="fa-solid fa-xmark"></i></span>`;

      card.querySelector('.remove-skill').addEventListener('click', () => {
        card.remove();
      });

      skillsContainer.appendChild(card);
      skillInput.value = "";
    }
  });
}
// Languages Form
function loadLanguagesForm() {
  formSection.innerHTML = `
    <h2><i class="fa-solid fa-language"></i> Languages</h2>
    <form id="languagesForm">
      <div class="form-group">
        <label for="language"><i class="fa-solid fa-language"></i> Language</label>
        <input type="text" id="language" placeholder="Enter a language" />
      </div>
      <button class="btn-primary" type="submit"><i class="fa-solid fa-plus"></i> Add Language</button>
    </form>
    <div class="languages-container" id="languagesContainer"></div>
  `;

  const languagesForm = document.getElementById('languagesForm');
  const languagesContainer = document.getElementById('languagesContainer');
  // Handle language addition
  languagesForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const languageInput = document.getElementById('language');
    const languageValue = languageInput.value.trim();
    // Only add non-empty languages
    if(languageValue !== "") {
      const card = document.createElement('div');
      card.classList.add('language-card');
      card.innerHTML = `<i class="fa-solid fa-globe"></i> ${languageValue} <span class="remove-language"><i class="fa-solid fa-xmark"></i></span>`;

      card.querySelector('.remove-language').addEventListener('click', () => {
        card.remove();
      });

      languagesContainer.appendChild(card);
      languageInput.value = "";
    }
  });
}

// Load employment form by default
loadEmploymentForm();
btnEmployment.classList.add('active');
// Button btnPersonal
btnPersonal.addEventListener('click', () => {
  clearActive();
  btnPersonal.classList.add('active');
  loadPersonalForm();
});
// Button btnEmployment
btnEmployment.addEventListener('click', () => {
  clearActive();
  btnEmployment.classList.add('active');
  loadEmploymentForm();
});
// Button btnEducation
btnEducation.addEventListener('click', () => {
  clearActive();
  btnEducation.classList.add('active');
  loadEducationForm();
});
// Button btnSkills
btnSkills.addEventListener('click', () => {
  clearActive();
  btnSkills.classList.add('active');
  loadSkillsForm();
});
// Button btnLanguages
btnLanguages.addEventListener('click', () => {
  clearActive();
  btnLanguages.classList.add('active');
  loadLanguagesForm();
});
