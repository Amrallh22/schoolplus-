import { initTheme } from './theme.js';

// تشغيل الثيم فوراً عند تحميل الملف
initTheme();
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.7.0/firebase-app.js";
import { getDatabase, ref, get, child } from "https://www.gstatic.com/firebasejs/10.7.0/firebase-database.js";

// تفعيل الثيم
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
const dbRef = ref(getDatabase(app));

const loginForm = document.getElementById('loginForm');

if (loginForm) {
    loginForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const email = document.getElementById('loginEmail').value;
        const password = document.getElementById('loginPassword').value;

        // جلب البيانات من فرع users
        get(child(dbRef, `users`)).then((snapshot) => {
            if (snapshot.exists()) {
                const users = snapshot.val();
                // البحث عن مستخدم يطابق الإيميل والباسورد
                const user = Object.values(users).find(u => u.email === email && u.password === password);
                
                if (user) {
                    alert(`مرحباً ${user.firstName}! تم تسجيل الدخول.`);
                    window.location.href = "./website/index.html"; // تأكد من وجود هذه الصفحة
                } else {
                    alert("الإيميل أو كلمة المرور غير صحيحة.");
                }
            } else {
                alert("لا يوجد مستخدمين مسجلين حالياً.");
            }
        }).catch(err => console.error(err));
    });
}