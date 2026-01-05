function GenPas(){
    let password = "";
    let up = document.getElementById("Uppercase").checked;
    let low = document.getElementById("Lowercase").checked;
    let num = document.getElementById("Number").checked;
    let sym = document.getElementById("Symbol").checked;
    let lowercase = "abcdefghijklmnopqrstuvwxyz";
    let uppercase = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
    let numbers = "0123456789";
    let symbols = "`~!@#$%^&*()-=+_\|//.,<>;:'[]{}";
    let charset = "";
    if (up) charset += uppercase;
    if(low) charset += lowercase;
    if(num) charset += numbers;
    if(sym) charset += symbols; 
    for(let i = 0; i < Math.floor(Math.random() * 100 + 1); i++){
        password += charset.charAt(Math.floor((Math.random() * (charset.length-1))));
    }
    document.getElementById("Output").textContent = password;
}