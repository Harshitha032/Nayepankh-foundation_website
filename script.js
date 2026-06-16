console.log("NayePankh Website Loaded");
function closeWelcome(){
    document.getElementById("welcome-box").style.display = "none";
}
const topBtn = document.getElementById("topBtn");

topBtn.addEventListener("click", () => {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
});
const darkBtn = document.getElementById("darkModeBtn");

darkBtn.addEventListener("click", () => {

    document.body.classList.toggle("dark-mode");

    if(document.body.classList.contains("dark-mode")){
        darkBtn.innerHTML = "☀️";
    }
    else{
        darkBtn.innerHTML = "🌙";
    }

});