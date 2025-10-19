 // Import the functions you need from the SDKs you need
 import { initializeApp } from "https://www.gstatic.com/firebasejs/11.6.0/firebase-app.js";
 import { getAuth, signInWithEmailAndPassword} from "https://www.gstatic.com/firebasejs/11.6.0/firebase-auth.js";

 // TODO: Add SDKs for Firebase products that you want to use
 // https://firebase.google.com/docs/web/setup#available-libraries

 // Your web app's Firebase configuration
 const firebaseConfig = {
   apiKey: "AIzaSyDIbzA_uORpY1lR5s5U-YBW5HJimQAL4Wg",
   authDomain: "quickcart-dbea9.firebaseapp.com",
   projectId: "quickcart-dbea9",
   storageBucket: "quickcart-dbea9.firebasestorage.app",
   messagingSenderId: "515649375459",
   appId: "1:515649375459:web:78aa9c1e9f67833a43c9d6"
 };

 // Initialize Firebase
 const app = initializeApp(firebaseConfig);
 const auth = getAuth(app);

 const loginbtn = document.getElementById('loginbtn');
 loginbtn.addEventListener('click', function(event) {
    event.preventDefault();
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;
    signInWithEmailAndPassword(auth, email, password)
  .then((userCredential) => {
    // Signed up 
    const user = userCredential.user;
    alert('Login Successfully');
    window.location.href="index.html";
    // ...
  })
  .catch((error) => {
    const errorCode = error.code;
    const errorMessage = error.message;
    alert(errorMessage)
    // ..
  });
 })