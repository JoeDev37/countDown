
document.title = 'Count Down'

const start = document.getElementById('start');
const reset = document.getElementById('reset');
const pause = document.getElementById('pause');

const h = document.getElementById('h');
const m = document.getElementById('m');
const s = document.getElementById('s');

let startTimer = null;

start.disabled = true;


[h, m, s].forEach(input => {
    input.addEventListener('input', () => {
        if (h.value >= 0 || m.value >= 0 || s.value >= 0) {
            start.disabled = false
        } else {
            start.disabled = true;
        }
    })
});

start.addEventListener('click', () => {
    function starInterval() {
        startTimer = setInterval(function() {
            timer();   
        }, 1000)
    }
    starInterval();
});

pause.addEventListener('click', () => {
    stopInterval();
});

reset.addEventListener('click', () => {
    h.value = 0;
    m.value = 0;
    s.value = 0;

    stopInterval();
});

function timer() {
    if (h.value == 0 && m.value == 0 && s.value == 0) {
        h.value = 0;
        m.value = 0;
        s.value = 0;

        start.disabled = true
    } else if (s.value != 0) {
        s.value--
    } else if (m.value != 0) {
        s.value = 59;
        m.value--
    } else if (h.value != 0 && m.value == 0) {
        m.value = 60;
        h.value--
    }
    if (h.value == 0 && m.value == 0 && s.value == 0) {
        start.disabled = true;
    }
    return;

}

function stopInterval() {
    clearInterval(startTimer);
}

[h, m, s].forEach(placeholder => {
    placeholder.placeholder = 0;
});

