// Import the functions you need from the SDKs you need
import { initializeApp } from "https://www.gstatic.com/firebasejs/11.6.0/firebase-app.js";
import {getAuth, createUserWithEmailAndPassword, signInWithEmailAndPassword} from "https://www.gstatic.com/firebasejs/11.6.0/firebase-auth.js";
import {getFirestore, setDoc, doc} from "https://www.gstatic.com/firebasejs/11.6.0/firebase-firestore.js"
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyBnBGTd7sInzNJmz8kLkkbdhBVva_FaH58",
  authDomain: "quickcart-c89e4.firebaseapp.com",
  projectId: "quickcart-c89e4",
  storageBucket: "quickcart-c89e4.firebasestorage.app",
  messagingSenderId: "929644957640",
  appId: "1:929644957640:web:3ffe5adab945d85ccf3afd"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

function showMessage(message,divId) {
    var messageDiv = document.getElementById(divId);
    messageDiv.style.display="block";
    messageDiv.innerHTML=message;
    messageDiv.style.opacity=1;
    setTimeout(function() {
        messageDiv.style.opacity=0;
    },5000);
}
const signUpbtn = document.getElementById("signupbtn");
signUpbtn.addEventListener('click', (event)=> {
    event.preventDefault();
    const name = document.getElementById("name").value;
    const mobileno = document.getElementById("mobileno").value;
    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;

    const auth = getAuth();
    const db = getFirestore();

    createUserWithEmailAndPassword(auth, email,password)
    .then((userCredential)=> {
        const user = userCredential.user;
        const userData = {
            email:email,
            name:name,
            mobileno:mobileno
        };
        showMessage('Account Created Successfully','signUpMessage');
        const docRef = doc(db, "users", user.uid);
        setDoc(docRef,userData)
        .then(()=> {
            window.location.href='login.html';

        })
        .catch((error)=> {
            console.error("error writing document", error);
        });
    })
    .catch((error)=> {
        const errorcode = error.code;
        if(errorcode=='auth/email-already-in-use') {
            showMessage('Email Addressed Already Exists !!!','signUpMessage');
        }
        else {
            showMessage('Unable to create user','signUpMessage'); 
        }
    })
});

const signIn=document.getElementById('loginbtn');
 signIn.addEventListener('click', (event)=>{
    event.preventDefault();
    const email=document.getElementById('email').value;
    const password=document.getElementById('password').value;
    const auth=getAuth();

    signInWithEmailAndPassword(auth, email,password)
    .then((userCredential)=>{
        showMessage('login is successful', 'loginMessage');
        const user=userCredential.user;
        localStorage.setItem('loggedInUserId', user.uid);
        window.location.href='index.html';
    })
    .catch((error)=>{
        const errorCode=error.code;
        if(errorCode==='auth/invalid-credential'){
            showMessage('Incorrect Email or Password', 'loginMessage');
        }
        else{
            showMessage('Account does not Exist', 'loginMessage');
        }
    })
 })