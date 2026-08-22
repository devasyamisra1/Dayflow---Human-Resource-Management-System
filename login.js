document.addEventListener('DOMContentLoaded', () => {
    const loginForm = document.getElementById('login-form');
    const loginBtn = document.getElementById('login-btn');
    const errorMsg = document.getElementById('login-error');
    
    // Elements for toggling mode
    const toggleModeBtn = document.getElementById('toggle-mode');
    const nameGroup = document.getElementById('name-group');
    const nameInput = document.getElementById('name');
    const formSubtitle = document.getElementById('form-subtitle');

    let isSignUp = false; // Tracks if we are in Login or Sign Up mode

    // 1. Toggle between Login and Sign Up
    toggleModeBtn.addEventListener('click', (e) => {
        e.preventDefault(); // Stop the link from jumping to the top of the page
        isSignUp = !isSignUp; // Flip the mode
        
        if (isSignUp) {
            // Switch to Sign Up UI
            nameGroup.style.display = 'block';
            nameInput.required = true;
            loginBtn.innerText = "Create Account";
            formSubtitle.innerText = "Create a new employee account";
            toggleModeBtn.innerText = "Already have an account? Sign in here.";
        } else {
            // Switch back to Login UI
            nameGroup.style.display = 'none';
            nameInput.required = false;
            loginBtn.innerText = "Sign In";
            formSubtitle.innerText = "Please sign in to your account";
            toggleModeBtn.innerText = "Don't have an account? Sign up here.";
        }
    });

    // 2. Handle Form Submission
    loginForm.addEventListener('submit', (e) => {
        e.preventDefault();
        errorMsg.style.display = 'none';
        loginBtn.disabled = true;
        
        // Change button text based on mode
        loginBtn.innerText = isSignUp ? "Creating Account..." : "Signing in...";

        const email = document.getElementById('email').value;
        const password = document.getElementById('password').value;
        // Get the name they typed, or default to Alex Developer if they just logged in
        const name = nameInput.value || "Alex Developer"; 

        setTimeout(() => {
            if (email && password.length >= 4) {
                
                const loggedInUser = {
                    name: name,
                    email: email,
                    role: isSignUp ? "New Employee" : "Frontend Engineer",
                    department: "Engineering",
                    phone: "+91 00000 00000"
                };

                // Save to browser memory
                localStorage.setItem('dayflow_session', JSON.stringify(loggedInUser));

                // Redirect to dashboard
                window.location.href = 'index.html';
                
            } else {
                errorMsg.innerText = "Please enter a valid email and password (min 4 chars).";
                errorMsg.style.display = 'block';
                loginBtn.innerText = isSignUp ? "Create Account" : "Sign In";
                loginBtn.disabled = false;
            }
        }, 800);
    });
});