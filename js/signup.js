import { initTheme } from './theme.js';

// تشغيل الثيم فوراً عند تحميل الملف
initTheme();
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.7.0/firebase-app.js";
import { getDatabase, ref, push, set } from "https://www.gstatic.com/firebasejs/10.7.0/firebase-database.js";

initTheme();

const firebaseConfig = {
    apiKey: "AIzaSyD2h0mXDc9R_PA-KfKTfCi5UnB7J2VBnU4",
    authDomain: "finalproject-ce1dd.firebaseapp.com",
    databaseURL: "https://finalproject-ce1dd-default-rtdb.firebaseio.com",
    projectId: "finalproject-ce1dd",
    storageBucket: "finalproject-ce1dd.firebasestorage.app",
    messagingSenderId: "496077784986",
    appId: "1:496077784986:web:71c5523607ec9694c65c23"
};

const app = initializeApp(firebaseConfig);
const db = getDatabase(app);

const signupForm = document.getElementById('signupForm');

if (signupForm) {
    signupForm.addEventListener('submit', (e) => {
        e.preventDefault();

        const userData = {
            firstName: document.getElementById('firstName').value,
            lastName: document.getElementById('lastName').value,
            email: document.getElementById('signupEmail').value,
            password: document.getElementById('signupPassword').value
        };

        const usersRef = ref(db, 'users');
        const newUserRef = push(usersRef);

        set(newUserRef, userData)
            .then(() => {
                alert("تم إنشاء الحساب بنجاح!");
                window.location.href = "index.html";
            })
            .catch(err => alert("خطأ في الاتصال: " + err.message));
    });
}