window.addEventListener('pageshow', () => {
    document.getElementById("file-upload").value = "";
});

const uploadFileButton = document.querySelectorAll("button");

const SUPABASE_URL = "https://ljwbkqbunpjsfsphbrmh.supabase.co";
const SUPABASE_KEY = "sb_publishable_SyiEXE8faneKk5yjwSvdeA_l1triaoc";


const supabaseClient = window.supabase.createClient(
    SUPABASE_URL,
    SUPABASE_KEY
);

document.addEventListener("DOMContentLoaded", async () => {

    const { data: { user }, error } =
        await supabaseClient.auth.getUser();

    if (error || !user) {
        // Not logged in
        window.location.href = "login.html";
        return;
    }

    // Logged in
    console.log("Logged in as:", user.email);
});

document.getElementById("file-upload").addEventListener('change', (e) => {
    const fileInput = e.target
    const count = fileInput.files.length;
    const fileLabel = document.getElementById("fileSelected"); 

    if (count === 0) {
      fileLabel.style.display = false;
    } else if (count === 1) {
      // Show the file name when only one is selected
      fileLabel.style.display = true;
      fileLabel.textContent = fileInput.files[0].name;
    } else {
      // Show the total count when multiple are selected
      fileLabel.style.display = true;
      fileLabel.textContent = `${count} files selected`;
    }
  });

uploadFileButton.forEach((button) => {
    button.addEventListener("click", async () => {
        if (button.id === "uploadFiles"){
            const selectedCategory = document.getElementById("cat-select").value;
            const fileInput = document.getElementById("file-upload");
            const files = fileInput.files; 

            if (!selectedCategory) {
                alert("Please select a category.");
                console.log("Category not selected");
                return;
            }

            if (files.length === 0) {
                alert("Please select at least one file to upload.");
                console.log("No files selected for upload");
                return;
            }

            const { data: { user } } = await supabaseClient.auth.getUser();
            if (!user) {
                console.error("You must login first!");
                window.location.href = "login.html";
                return;
            }

            console.log(`Uploading ${files.length} files to category: ${selectedCategory}`);
            button.disabled = true; // Disable the button to prevent multiple clicks
            button.textContent = "Uploading..."; // Change button text to indicate uploading

            // upload files to supabase storage
            for(const file of files){
                const fileName = `${selectedCategory}/${crypto.randomUUID()}${file.name}`;
                
                const { data, error } = await supabaseClient
                    .storage
                    .from("uploads")
                    .upload(fileName, file, {
                        cacheControl: "3600",
                        upsert: false
                    });
                if(error){
                    console.error(`Failed: ${file.name}`, error.message);
                    continue;
                }

                const { data: urlData } = supabaseClient
                    .storage
                    .from("uploads")
                    .getPublicUrl(data.path); 
            }
            
            // after upload
            console.log("Upload completed.");
            // button.disabled = false; // Re-enable the button after upload
            // button.textContent = "Upload Files"; // Reset button text after upload
            // fileInput.value = ""; // Clear selected files
            window.location.reload()
        }
    });
});
