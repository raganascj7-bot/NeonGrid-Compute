const display = document.getElementById('display');
    const buttons = document.querySelectorAll('button');

    // We loop through every button and add a listener
    buttons.forEach(btn => {
        btn.addEventListener('click', () => {
            const val = btn.innerText;

            if (val === 'C') {
                display.value = '';
            } else if (val === 'DEL') {
                display.value = display.value.slice(0, -1);
            } else if (val === '=') {
                try {
                    display.value = eval(display.value);
                } catch {
                    display.value = "ERR_SYSTEM_FAIL";
                }
            } else {
                display.value += val;
            }
        });
    });