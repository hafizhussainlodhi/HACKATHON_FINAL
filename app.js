const signupForm = document.getElementById('signupForm');
const message = document.getElementById('message');

signupForm.addEventListener('submit', async (e) => {
    e.preventDefault(); 

    
    const username = document.getElementById('username').value;
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;

    const signupData = {
        username: username,
        email: email,
        password: password
    };

    try {
        message.textContent = "Processing...";
        message.style.color = "blue";

        // API Call
        const response = await fetch('http://localhost:5500/user/registrer', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json' //
            },
            body: JSON.stringify(signupData) 
        });

        const data = await response.json();

        if (data.success) {
            message.textContent = "Signup Successful! Redirection to login...";
            message.style.color = "green";
            
            
            setTimeout(() => {
                
            }, 2000);
        } else {
            message.textContent = data.message || "Signup Failed!";
            message.style.color = "red";
        }

    } catch (error) {
        console.error("Error:", error);
        message.textContent = "Server connection failed!";
        message.style.color = "red";
    }
});











