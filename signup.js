 // Import the functions you need from the SDKs you need
 import { initializeApp } from "https://www.gstatic.com/firebasejs/11.6.0/firebase-app.js";
 import { getAuth, createUserWithEmailAndPassword} from "https://www.gstatic.com/firebasejs/11.6.0/firebase-auth.js";
 import {getFirestore, setDoc, doc} from "https://www.gstatic.com/firebasejs/11.6.0/firebase-firestore.js"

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
 const db = getFirestore();

 const signupbtn = document.getElementById('signupbtn');
 signupbtn.addEventListener('click', function(event) {
    event.preventDefault();
    const name = document.getElementById('name').value;
    const mobileno = document.getElementById('mobileno').value;
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;
    createUserWithEmailAndPassword(auth, email, password)
  .then((userCredential) => {
    // Signed up 
    const user = userCredential.user;
    const userData = {
        email:email,
        name:name,
        mobileno:mobileno
    };
    const docRef = doc(db, "users", user.uid);
        setDoc(docRef,userData)
        .then(()=> {
            alert("Account Created Successfully");
            window.location.href='login.html';

        })
        .catch((error)=> {
            console.error("error writing document", error);
        });
    // ...
  })
  .catch((error) => {
    const errorCode = error.code;
    const errorMessage = error.message;
    alert(errorMessage);
    // ..
  });
 })