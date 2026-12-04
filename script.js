// Show the current year in the footer.
document.getElementById("current-year").textContent = new Date().getFullYear();

// Show a short result after the server redirects back to the contact section.
function showFormStatus() {
	var result = new URLSearchParams(window.location.search).get("status");
	var messages = {
		sent: "Thanks! Your message has been sent.",
		invalid: "Enter your name, a valid email, and a message.",
		database: "The message could not be saved. Check the MySQL connection.",
	};
	var notice = document.getElementById("form-notice");
	if (notice && messages[result]) notice.textContent = messages[result];
}

showFormStatus();
