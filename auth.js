const firebaseConfig = {
  apiKey: "AIzaSyAWkGyY3pC-LNH-6Ike3mOJ-XoZjV0LkjA",
  authDomain: "bittcode-9.firebaseapp.com",
  projectId: "bittcode-9",
  storageBucket: "bittcode-9.firebasestorage.app",
  messagingSenderId: "831510190628",
  appId: "1:831510190628:web:87d39babbdcd45201b16b1",
  measurementId: "G-Y506DPQ9WT"
};

firebase.initializeApp(firebaseConfig);
const auth = firebase.auth();
const db = firebase.firestore();
const storage = firebase.storage();

function adminLogin(email, password){
    auth.signInWithEmailAndPassword(email, password)
    .then(function(){
        if(email.toLowerCase() !== 'nikhilprajapati2370@gmail.com'){
            alert("Access Denied: Not admin");
            auth.signOut();
        } else {
            window.location.href = "dashboard-admin.html";
        }
    })
    .catch(function(err){ alert(err.message); });
}

function studentSignup(email, password){
    auth.createUserWithEmailAndPassword(email, password)
    .then(function(){ window.location.href="dashboard-student.html"; })
    .catch(function(err){ alert(err.message); });
}

function studentLogin(email, password){
    auth.signInWithEmailAndPassword(email, password)
    .then(function(){ window.location.href="dashboard-student.html"; })
    .catch(function(err){ alert(err.message); });
}
