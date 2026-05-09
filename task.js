const cookie = document.getElementById('cookie');
const counter = document.getElementById('clicker__counter');

let small = false;

cookie.onclick = function () {
    counter.textContent++;

    if (small) {
        cookie.width = 200;
        small = false;
    } else {
        cookie.width = 180;
        small = true;
    }
};