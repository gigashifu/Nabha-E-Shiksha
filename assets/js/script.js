document.addEventListener("DOMContentLoaded", () => {
  const loginScreen = document.getElementById("login-screen");
  const dashboard = document.getElementById("dashboard");
  const loginBtn = document.getElementById("login-btn");
  const subjectButtons = document.querySelectorAll(".subject-btn");
  const contentArea = document.getElementById("content-area");

  const contentData = {
    math: `<h3>Mathematics</h3><p>Welcome to Math class! Here are your resources:</p><ul><li><a href="#" onclick="alert('Opening video on Algebra...')">Video: Introduction to Algebra</a></li><li><a href="#" onclick="alert('Opening PDF on Geometry...')">PDF: Geometry Basics</a></li><li><a href="#" onclick="alert('Starting Math quiz...')">Quiz: Simple Arithmetic</a></li></ul>`,
    science: `<h3>Science</h3><p>Welcome to Science class! Explore the world around you:</p><ul><li><a href="#" onclick="alert('Opening video on Photosynthesis...')">Video: How Plants Make Food</a></li><li><a href="#" onclick="alert('Opening PDF on the Solar System...')">PDF: Our Solar System</a></li><li><a href="#" onclick="alert('Starting Science quiz...')">Quiz: The Water Cycle</a></li></ul>`,
    english: `<h3>English</h3><p>Welcome to English class! Let's improve our grammar and vocabulary:</p><ul><li><a href="#" onclick="alert('Opening video on Nouns...')">Video: Understanding Nouns</a></li><li><a href="#" onclick="alert('Opening PDF on Tenses...')">PDF: Guide to Verb Tenses</a></li><li><a href="#" onclick="alert('Starting English quiz...')">Quiz: Punctuation Practice</a></li></ul>`,
  };

  loginBtn.addEventListener("click", () => {
    loginScreen.classList.add("hidden");
    dashboard.classList.remove("hidden");
    contentArea.innerHTML =
      "<p>Please select a subject from above to see the learning materials.</p>";
  });

  subjectButtons.forEach((button) => {
    button.addEventListener("click", () => {
      loadContent(button.dataset.subject);
    });
  });

  function loadContent(subject) {
    contentArea.innerHTML =
      contentData[subject] ||
      "<p>No content available for this subject yet.</p>";
  }
});
