var nameInput = document.getElementById('nameInput');
var emailInput = document.getElementById('emailInput');
var passwordInput = document.getElementById('passwordInput');
var doneMessage = document.getElementById('done');
var invalidMessage = document.getElementById('invalid');
var welcomeName = document.getElementById('welcomeName');
var welcomeEmail = document.getElementById('welcomeEmail');
var welcomeDate = document.getElementById('welcomeDate');
var rememberMe = document.getElementById('rememberMe');
var strengthFill = document.getElementById('strengthFill');
var strengthText = document.getElementById('strengthText');
var allAccounts;
if (localStorage.getItem('dataStorage')!=null) {
    allAccounts=JSON.parse(localStorage.getItem('dataStorage'));
}
else{
    allAccounts=[];
}

if (welcomeName!=null) {
    var currentUser=getCurrentUser();
    if (currentUser!=null) {
        welcomeName.innerHTML=`${getGreeting()}, ${currentUser.name}`;
        welcomeEmail.innerHTML=`<i class="fa-solid fa-envelope me-2"></i>${currentUser.email}`;
        if (currentUser.joinDate!=undefined) {
            welcomeDate.innerHTML=`<i class="fa-solid fa-calendar me-2"></i>Joined on ${currentUser.joinDate}`;
        }
    }
    else{
        window.location.href='login.html';
    }
}

function getCurrentUser(){
    if (localStorage.getItem('currentUser')!=null) {
        return JSON.parse(localStorage.getItem('currentUser'));
    }
    else if (sessionStorage.getItem('currentUser')!=null) {
        return JSON.parse(sessionStorage.getItem('currentUser'));
    }
    return null;
}

function getGreeting(){
    var hour=new Date().getHours();
    if (hour<12) {
        return 'Good morning';
    }
    else if (hour<18) {
        return 'Good afternoon';
    }
    else{
        return 'Good evening';
    }
}

function btnSignup(){
    if (nameInput.value==''||emailInput.value==''||passwordInput.value=='') {
        showMessage(doneMessage,'All inputs are required',false);
    }
    else if (!validateName()) {
        showMessage(doneMessage,'Name must contain letters only',false);
    }
    else if (!validateEmail()) {
        showMessage(doneMessage,'Email is not valid (example: name@gmail.com)',false);
    }
    else if (!validatePassword()) {
        showMessage(doneMessage,'Password must be at least 8 characters with letters and numbers',false);
    }
    else if (isEmailExist()) {
        showMessage(doneMessage,'Email already exists',false);
    }
    else{
        var data={
            name:nameInput.value.trim(),
            email:emailInput.value.trim().toLowerCase(),
            password:passwordInput.value,
            joinDate:new Date().toLocaleDateString('en-GB')
        }
        allAccounts.push(data);
        localStorage.setItem('dataStorage',JSON.stringify(allAccounts));
        showMessage(doneMessage,'Success, redirecting to login...',true);
        clearSignup();
        setTimeout(function(){
            window.location.href='html/login.html';
        },1500);
    }
}

function btnLogin(){
    if (emailInput.value==''||passwordInput.value=='') {
        showMessage(invalidMessage,'All inputs are required',false);
        return;
    }
    for(var i=0;i<allAccounts.length;i++){
        if (emailInput.value.trim().toLowerCase()==allAccounts[i].email&&passwordInput.value==allAccounts[i].password) {
            var user={
                name:allAccounts[i].name,
                email:allAccounts[i].email,
                joinDate:allAccounts[i].joinDate
            }
            if (rememberMe.checked) {
                localStorage.setItem('currentUser',JSON.stringify(user));
            }
            else{
                sessionStorage.setItem('currentUser',JSON.stringify(user));
            }
            window.location.href='welcome.html';
            return;
        }
    }
    showMessage(invalidMessage,'Incorrect email or password',false);
}

function btnLogout(){
    localStorage.removeItem('currentUser');
    sessionStorage.removeItem('currentUser');
    window.location.href='login.html';
}

function checkStrength(){
    var password=passwordInput.value;
    var score=0;
    if (password.length>=8) {
        score++;
    }
    if (/[A-Z]/.test(password)&&/[a-z]/.test(password)) {
        score++;
    }
    if (/\d/.test(password)) {
        score++;
    }
    if (/[^A-Za-z\d]/.test(password)) {
        score++;
    }
    if (password=='') {
        strengthFill.style.width='0%';
        strengthText.innerHTML='';
    }
    else if (score<=1) {
        setStrength('25%','#dc3545','Weak');
    }
    else if (score<=3) {
        setStrength('60%','#ffc107','Medium');
    }
    else{
        setStrength('100%','#28a745','Strong');
    }
}

function setStrength(width,color,text){
    strengthFill.style.width=width;
    strengthFill.style.backgroundColor=color;
    strengthText.innerHTML=text;
    strengthText.style.color=color;
}

function isEmailExist(){
    for(var i=0;i<allAccounts.length;i++){
        if (allAccounts[i].email==emailInput.value.trim().toLowerCase()) {
            return true;
        }
    }
    return false;
}

function showMessage(element,message,success){
    element.innerHTML=message;
    if (success) {
        element.classList.add('text-success');
        element.classList.remove('text-danger');
    }
    else{
        element.classList.add('text-danger');
        element.classList.remove('text-success');
    }
}

function validateName(){
    var regexName=/^[a-z ,.'-]+$/i;
    if (regexName.test(nameInput.value.trim())) {
        nameInput.classList.add('is-valid');
        nameInput.classList.remove('is-invalid');
        return true;
    }
    else{
        nameInput.classList.add('is-invalid');
        nameInput.classList.remove('is-valid');
        return false;
    }
}
function validateEmail(){
    var regexEmail=/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    if (regexEmail.test(emailInput.value.trim())) {
        emailInput.classList.add('is-valid');
        emailInput.classList.remove('is-invalid');
        return true;
    }
    else{
        emailInput.classList.add('is-invalid');
        emailInput.classList.remove('is-valid');
        return false;
    }
}
function validatePassword(){
    var regexPassword=/^(?=.*[A-Za-z])(?=.*\d).{8,}$/;
    if (regexPassword.test(passwordInput.value)) {
        passwordInput.classList.add('is-valid');
        passwordInput.classList.remove('is-invalid');
        return true;
    }
    else{
        passwordInput.classList.add('is-invalid');
        passwordInput.classList.remove('is-valid');
        return false;
    }
}
function clearLogin(){
    emailInput.value='';
    passwordInput.value='';
}
function clearSignup(){
    nameInput.value='';
    emailInput.value='';
    passwordInput.value='';
    nameInput.classList.remove('is-valid','is-invalid');
    emailInput.classList.remove('is-valid','is-invalid');
    passwordInput.classList.remove('is-valid','is-invalid');
    checkStrength();
}

function togglePassword(icon){
    if (passwordInput.type=='password') {
        passwordInput.type='text';
        icon.classList.replace('fa-eye','fa-eye-slash');
    }
    else{
        passwordInput.type='password';
        icon.classList.replace('fa-eye-slash','fa-eye');
    }
}

document.addEventListener('keydown',function(e){
    if (e.key=='Enter') {
        if (nameInput!=null) {
            btnSignup();
        }
        else if (invalidMessage!=null) {
            btnLogin();
        }
    }
});
