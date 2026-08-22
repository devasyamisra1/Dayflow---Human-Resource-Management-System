document.addEventListener('DOMContentLoaded', () => {
    
    // 1. Check if someone is logged in
    const sessionData = localStorage.getItem('dayflow_session');

    if (!sessionData) {
        // Kick them back to login if they bypassed it
        window.location.href = 'login.html';
        return;
    }

    // 2. Parse the saved user data
    let user = JSON.parse(sessionData);

    // 3. Function to update the Avatar Card on the left
    const updateAvatarCard = (profile) => {
        document.getElementById('profile-name').innerText = profile.name;
        document.getElementById('profile-initial').innerText = profile.name.charAt(0).toUpperCase();
        document.getElementById('profile-role').innerText = profile.role;
    };

    // Run it once on page load
    updateAvatarCard(user);

    // 4. Pre-fill the inputs
    const nameInput = document.getElementById('input-name');
    nameInput.value = user.name;

    const roleInput = document.getElementById('input-role');
    roleInput.value = user.role;

    const phoneInput = document.getElementById('input-phone');
    phoneInput.value = user.phone;

    // We populate the email, but lock it so they can't change their login ID!
    const emailInput = document.getElementById('input-email');
    emailInput.value = user.email;
    emailInput.readOnly = true;
    emailInput.style.backgroundColor = "var(--df-bg-neutral)"; // Make it look disabled

    // 5. Handle Form Submission (Saving changes)
    const profileForm = document.getElementById('profile-form');
    const saveBtn = document.getElementById('save-btn');
    const saveMsg = document.getElementById('save-msg');

    profileForm.addEventListener('submit', (e) => {
        e.preventDefault(); 
        saveBtn.innerText = "Saving...";
        saveBtn.disabled = true;

        // Update our user object with the new typed values
        user.name = nameInput.value;
        user.role = roleInput.value;
        user.phone = phoneInput.value;
        // Notice we don't update user.email because it's locked!

        setTimeout(() => {
            // Save the updated data back to the browser's session memory
            localStorage.setItem('dayflow_session', JSON.stringify(user));
            
            // Instantly update the Avatar Card UI
            updateAvatarCard(user);

            // Show success state
            saveBtn.innerText = "Save Changes";
            saveBtn.disabled = false;
            saveMsg.style.display = 'block';

            // Hide the success message after 3 seconds
            setTimeout(() => {
                saveMsg.style.display = 'none';
            }, 3000);

        }, 600); // 0.6 second fake network delay
    });
});