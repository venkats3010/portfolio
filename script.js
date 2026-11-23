
// Mobile navigation
const menuToggle = document.getElementById("menuToggle");
const navbar = document.getElementById("navbar");

menuToggle.addEventListener("click", () => {
  navbar.classList.toggle("active");
});

document.querySelectorAll("#navbar a").forEach(link => {
  link.addEventListener("click", () => {
    navbar.classList.remove("active");
  });
});

// Resume preview upload
const resumeUpload = document.getElementById("resumeUpload");
const resumePreview = document.getElementById("resumePreview");
const uploadMessage = document.getElementById("uploadMessage");

let uploadedResumeURL = null;

resumeUpload.addEventListener("change", function () {
  const file = this.files[0];

  if (uploadedResumeURL) {
    URL.revokeObjectURL(uploadedResumeURL);
    uploadedResumeURL = null;
  }

  resumePreview.hidden = true;
  resumePreview.removeAttribute("src");

  if (!file) {
    uploadMessage.textContent = "";
    return;
  }

  if (
    file.type !== "application/pdf" ||
    !file.name.toLowerCase().endsWith(".pdf")
  ) {
    uploadMessage.textContent = "Please select a valid PDF file.";
    this.value = "";
    return;
  }

  if (file.size > 10 * 1024 * 1024) {
    uploadMessage.textContent = "Maximum file size is 10 MB.";
    this.value = "";
    return;
  }

  uploadedResumeURL = URL.createObjectURL(file);

  resumePreview.src = uploadedResumeURL;
  resumePreview.hidden = false;

  uploadMessage.textContent =
    "Resume successfully selected: " + file.name;
});

window.addEventListener("beforeunload", () => {
  if (uploadedResumeURL) {
    URL.revokeObjectURL(uploadedResumeURL);
  }
});
