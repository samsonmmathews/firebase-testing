// Import the functions you need from the SDKs you need
import { initializeApp } from "https://www.gstatic.com/firebasejs/12.2.1/firebase-app.js";
import { getDatabase, ref, onValue, get, child } from "https://www.gstatic.com/firebasejs/12.2.1/firebase-database.js";

// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
    apiKey: "AIzaSyB5MpQDkliEYMzOowKnTYGNExuXFH5_xOA",
    authDomain: "testproject-13f38.firebaseapp.com",
    databaseURL: "https://testproject-13f38-default-rtdb.firebaseio.com",
    projectId: "testproject-13f38",
    storageBucket: "testproject-13f38.firebasestorage.app",
    messagingSenderId: "698997431651",
    appId: "1:698997431651:web:36c5b1f92cdb4a1876c756"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Realtime Database and get a reference to the service
const database = getDatabase(app);

const dbRef = ref(database);

get(child(dbRef, "comments"))
    .then((snapshot) => {
        if (snapshot.exists()) {
            const data = snapshot.val();
            const container = document.getElementById("dataList");

            container.innerHTML = "";

            for (const key in data) {
                const div = document.createElement("div");
                div.innerHTML = `${data[key].name}: ${data[key].text}`;
                container.appendChild(div);
            }
        } else {
            document.getElementById("dataList").innerText = "No data available.";
        }
    })
    .catch((error) => {
        console.error("Error reading data:", error);
    });