document.getElementById('darkForm').addEventListener('submit', function(e) {
    e.preventDefault();

    let isValid = true;

    // 1. Validation: ชื่อ-นามสกุล
    const nameInput = document.getElementById('username');
    const nameError = document.getElementById('nameError');
    if (nameInput.value.trim() === "") {
        nameError.innerText = "กรุณาระบุชื่อ-นามสกุล";
        nameInput.classList.add('invalid');
        isValid = false;
    } else {
        nameError.innerText = "";
        nameInput.classList.remove('invalid');
    }

    // 2. Validation: อีเมล
    const emailInput = document.getElementById('email');
    const emailError = document.getElementById('emailError');
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(emailInput.value)) {
        emailError.innerText = "รูปแบบอีเมลไม่ถูกต้อง";
        emailInput.classList.add('invalid');
        isValid = false;
    } else {
        emailError.innerText = "";
        emailInput.classList.remove('invalid');
    }

    // 3. Validation: รหัสผ่าน
    const passInput = document.getElementById('password');
    const passError = document.getElementById('passError');
    if (passInput.value.length < 6) {
        passError.innerText = "รหัสผ่านต้องมีความยาว 6 ตัวอักษรขึ้นไป";
        passInput.classList.add('invalid');
        isValid = false;
    } else {
        passError.innerText = "";
        passInput.classList.remove('invalid');
    }

    if (isValid) {
        alert("✅ ส่งข้อมูลสำเร็จ! ยินดีต้อนรับคุณ " + nameInput.value);
        // this.reset(); // เคลียร์ฟอร์ม
    }
});