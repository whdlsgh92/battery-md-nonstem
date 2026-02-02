// Small enhancements only (no framework)
(() => {
  // Set current year
  const y = document.getElementById("year");
  if (y) y.textContent = new Date().getFullYear();

  // Warn if application URL not replaced
  const links = document.querySelectorAll('a[href="YOUR_FORM_URL"]');
  if (links.length) {
    links.forEach(a => {
      a.addEventListener("click", (e) => {
        e.preventDefault();
        alert("YOUR_FORM_URL is not set.\nEdit index.html and replace YOUR_FORM_URL with your actual form link.");
      });
    });
  }
})();
