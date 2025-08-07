document.addEventListener("DOMContentLoaded", function () {
    let currentStep = 0;
  
    const formSteps = document.querySelectorAll(".form-step");
    const stepItems = document.querySelectorAll(".step-item");
    const stepLines = document.querySelectorAll(".step-line");
  
    const prevBtn = document.getElementById("prevBtn");
    const nextBtn = document.getElementById("nextBtn");
    const submitBtn = document.getElementById("submitBtn");
    const form = document.getElementById("multiStepForm");
  
    function showStep(index) {
      formSteps.forEach((step, i) => {
        step.classList.toggle("active", i === index);
      });
  
      stepItems.forEach((item, i) => {
        item.classList.toggle("active", i <= index);
      });
  
      stepLines.forEach((line, i) => {
        line.style.background = i < index ? "#5a5df0" : "#e1e1f0";
      });
  
      prevBtn.style.display = index > 0 ? "inline-block" : "none";
      nextBtn.style.display = index < formSteps.length - 1 ? "inline-block" : "none";
      submitBtn.style.display = index === formSteps.length - 1 ? "inline-block" : "none";
    }
  
    nextBtn.addEventListener("click", function () {
      if (currentStep < formSteps.length - 1) {
        currentStep++;
        showStep(currentStep);
        // document.getElementById('addSibling').classList.add('d-none');
      }
    });
  
    prevBtn.addEventListener("click", function () {
      if (currentStep > 0) {
        currentStep--;
        showStep(currentStep);
        // document.getElementById('addSibling').classList.remove('d-none');
      }
    });
  
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      alert("Form submitted!");
    });
  
    // INIT
    showStep(currentStep);
  
    // Toggle switch logic
    const toggleOptions = document.querySelectorAll(".toggle-option");
    toggleOptions.forEach(option => {
      option.addEventListener("click", () => {
        toggleOptions.forEach(o => o.classList.remove("active"));
        option.classList.add("active");
  
        const selectedValue = option.getAttribute("data-value");
        console.log("Selected:", selectedValue);
      });
    });
  
    // Show toggle when "addSibling" is clicked
    const addSiblingBtn = document.getElementById("addSibling");
    if (addSiblingBtn) {
      addSiblingBtn.addEventListener("click", () => {
        document.getElementById("profileToggle").classList.remove("d-none");
      });
    }
  });

  // Attach event listeners to both radio buttons
  document.getElementById("yes").addEventListener("change", toggleDiv);
  document.getElementById("no").addEventListener("change", toggleDiv);

  function toggleDiv() {
    const yesChecked = document.getElementById("yes").checked;
    document.getElementById("showToggle").style.display = yesChecked ? "flex" : "none";
  }

  // Call once on page load to apply correct initial state
  window.onload = toggleDiv;

  function toggleParentDetails() {
    const motherRadio = document.getElementById("radio-mother");
    const fatherRadio = document.getElementById("radio-father");
  
    const motherDiv = document.getElementById("mothers-details");
    const fatherDiv = document.getElementById("fathers-details");
  
    const primaryMother = document.getElementById("primary-mother");
    const primaryFather = document.getElementById("primary-father");
  
    if (motherRadio.checked) {
      motherDiv.classList.add("active");
      fatherDiv.classList.remove("active");
  
      primaryMother.style.display = "inline-block";
      primaryFather.style.display = "none";
    } else if (fatherRadio.checked) {
      fatherDiv.classList.add("active");
      motherDiv.classList.remove("active");
  
      primaryFather.style.display = "inline-block";
      primaryMother.style.display = "none";
    }
  }
  const elem = document.getElementById('my-datepicker');
  const datepicker = new Datepicker(elem, {
    format: 'dd/mm/yyyy',
    autohide: true
  });
  function toggleTextarea() {
    const checkbox = document.getElementById("allergy");
    const textareaRow = document.getElementById("allergy-details");
    textareaRow.style.display = checkbox.checked ? "block" : "none";
  }