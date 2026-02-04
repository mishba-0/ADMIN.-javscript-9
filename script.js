document.addEventListener('DOMContentLoaded', () => {
    const loginForm = document.getElementById('loginForm');
    if (loginForm) {
        loginForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const name = document.getElementById('name').value;
            // Store login status and username in local storage
            localStorage.setItem('isLoggedIn', 'true');
            localStorage.setItem('username', name);
            // Redirect to dashboard page
            window.location.href = 'dashboard.html';
        });
    }
});
