const form = document.getElementById("regForm");
const successMsg = document.getElementById("successMsg");
const fields = {
    name: document.getElementById("name"),
    surname: document.getElementById("surname"),
    email: document.getElementById("email"),
    age: document.getElementById("age"),
    password: document.getElementById("password"),
    confirm: document.getElementById("confirmPassword")
};
const errors = {
    name: document.getElementById("nameError"),
    surname: document.getElementById("surnameError"),
    email: document.getElementById("emailError"),
    age: document.getElementById("ageError"),
    password: document.getElementById("passwordError"),
    confirm: document.getElementById("confirmError")
};

// локализацыя
const texts = {
    uk: {
        name: "Ім'я",
        surname: "Прізвище",
        email: "Email",
        age: "Вік",
        password: "Пароль",
        confirm: "Підтвердження пароля",
        register: "Зареєструватися",
        success: "Реєстрація успішна!",
        errors: {
            name: "Мінімум 3 символи",
            surname: "Мінімум 3 символи",
            email: "Невірний формат email",
            age: "Вік має бути від 16 до 100",
            password: "Мінімум 6 символів та хоча б одна цифра",
            confirm: "Паролі не співпадають"
        }
    },
    en: {
        name: "First name",
        surname: "Last name",
        email: "Email",
        age: "Age",
        password: "Password",
        confirm: "Confirm Password",
        register: "Register",
        success: "Registration successful!",
        errors: {
            name: "At least 3 characters",
            surname: "At least 3 characters",
            email: "Invalid email format",
            age: "Age must be between 16 and 100",
            password: "At least 6 chars & one digit",
            confirm: "Passwords do not match"
        }
    }
};

let currentLang = "uk";
function setLang(lang) {
    currentLang = lang;
    document.getElementById("labelName").textContent = texts[lang].name;
    document.getElementById("labelSurname").textContent = texts[lang].surname;
    document.getElementById("labelEmail").textContent = texts[lang].email;
    document.getElementById("labelAge").textContent = texts[lang].age;
    document.getElementById("labelPassword").textContent = texts[lang].password;
    document.getElementById("labelConfirm").textContent = texts[lang].confirm;
    document.getElementById("submitBtn").textContent = texts[lang].register;
}
setLang(currentLang);

// переключения языка с укр на англ и на оборот
document.getElementById("langSwitch").addEventListener("change", (e) => {
    setLang(e.target.value);
});

// темная тема
document.getElementById("themeSwitch").addEventListener("click", () => {
    document.body.classList.toggle("dark");
});

// Валідація
function validate() {
    let valid = true;
    successMsg.textContent = "";
    const t = texts[currentLang].errors;

    if (fields.name.value.trim().length < 3) {
        errors.name.textContent = t.name;
        fields.name.className = "error";
        valid = false;
    } else {
        errors.name.textContent = "";
        fields.name.className = "success";
    }

    if (fields.surname.value.trim().length < 3) {
        errors.surname.textContent = t.surname;
        fields.surname.className = "error";
        valid = false;
    } else {
        errors.surname.textContent = "";
        fields.surname.className = "success";
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(fields.email.value.trim())) {
        errors.email.textContent = t.email;
        fields.email.className = "error";
        valid = false;
    } else {
        errors.email.textContent = "";
        fields.email.className = "success";
    }

    const age = parseInt(fields.age.value, 10);
    if (isNaN(age) || age < 16 || age > 100) {
        errors.age.textContent = t.age;
        fields.age.className = "error";
        valid = false;
    } else {
        errors.age.textContent = "";
        fields.age.className = "success";
    }

    const pass = fields.password.value;
    if (pass.length < 6 || !/\d/.test(pass)) {
        errors.password.textContent = t.password;
        fields.password.className = "error";
        valid = false;
    } else {
        errors.password.textContent = "";
        fields.password.className = "success";
    }

    if (fields.confirm.value !== pass || fields.confirm.value === "") {
        errors.confirm.textContent = t.confirm;
        fields.confirm.className = "error";
        valid = false;
    } else {
        errors.confirm.textContent = "";
        fields.confirm.className = "success";
    }

    return valid;
}

form.addEventListener("submit", (e) => {
    e.preventDefault();
    if (validate()) {
        successMsg.textContent = texts[currentLang].success;
        form.reset();
        Object.values(fields).forEach(f => f.className = "");
    }
});
