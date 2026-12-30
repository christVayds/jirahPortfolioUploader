const SUPABASE_URL = "https://ljwbkqbunpjsfsphbrmh.supabase.co";
const SUPABASE_KEY = "sb_publishable_SyiEXE8faneKk5yjwSvdeA_l1triaoc";


const supabaseClient = window.supabase.createClient(
    SUPABASE_URL,
    SUPABASE_KEY
);

const uploadFileButton = document.querySelectorAll("button");
const errorMessage = document.getElementById("errormessage");

uploadFileButton.forEach((button) => {
    button.addEventListener("click", async () => {
        if(button.id === "loginButton"){
            const email = document.getElementById("email").value;
            const password = document.getElementById("password").value;

            button.disabled = true;
            button.textContent = "Logging in...";

            const { data, error } = await supabaseClient.auth.signInWithPassword({
                email,
                password
            });

            if (error) {
                console.error(error.message);
                errorMessage.style.display = "block";
                button.disabled = false;
                button.textContent = "Login";
                return;
            }

            console.log("Logged in!", data.user.email);
            window.location.href = "index.html";
        }
    }); 
});
