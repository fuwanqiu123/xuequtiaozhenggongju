(function () {
    const overlay = document.getElementById('login-overlay');
    const form = document.getElementById('login-form');
    const username = document.getElementById('login-username');
    const password = document.getElementById('login-password');
    const error = document.getElementById('login-error');
    const current = document.getElementById('current-username');
    function showSession() {
        const verified = sessionStorage.getItem('districtLoginVerified') === '1';
        overlay.hidden = verified;
        current.textContent = verified ? sessionStorage.getItem('districtLoginUsername') || '' : '';
        if (!verified) username.focus();
    }
    form.addEventListener('submit', function (event) {
        event.preventDefault();
        const name = username.value.trim();
        if (!name) { error.textContent = '请输入用户名'; username.focus(); return; }
        if (password.value !== CryptoJS.MD5(name).toString().slice(0, 8)) {
            error.textContent = '用户名或密码错误'; password.value = ''; password.focus(); return;
        }
        sessionStorage.setItem('districtLoginVerified', '1');
        sessionStorage.setItem('districtLoginUsername', name);
        password.value = ''; error.textContent = ''; showSession();
    });
    document.getElementById('logout').addEventListener('click', function () {
        sessionStorage.removeItem('districtLoginVerified');
        sessionStorage.removeItem('districtLoginUsername');
        location.reload();
    });
    showSession();
})();
