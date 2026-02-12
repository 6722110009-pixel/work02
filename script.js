const display = document.getElementById('result');
const buttons = document.querySelectorAll('.btn');

let currentInput = '';
let computationString = '';

buttons.forEach(button => {
    button.addEventListener('click', () => {
        const value = button.getAttribute('data-value');

        if (value === 'AC') {
            currentInput = '';
            computationString = '';
            display.value = '';
        } else if (value === 'DEL') {
            currentInput = currentInput.toString().slice(0, -1);
            display.value = currentInput;
        } else if (value === '=') {
            try {
                // Using Function to safely evaluate string math expression
                // Replace stylistic 'x' or other symbols if used, but here we used standard * / - +
                // Security Note: eval() text from controlled buttons is generally safe, but
                // creating a Function is slightly cleaner than direct eval().
                if (currentInput === '') return;

                // Replace % with /100 for percentage calculation
                // It's tricky in standard eval, usually 50% = 0.5
                // Let's implement simple replacement: number% -> number/100
                let evalString = currentInput.replace(/%/g, '/100');

                const result = new Function('return ' + evalString)();

                // Formatting result to avoid long decimals
                const formattedResult = Number.isInteger(result) ? result : parseFloat(result.toFixed(8));

                display.value = formattedResult;
                currentInput = formattedResult.toString();
            } catch (error) {
                display.value = 'Error';
                currentInput = '';
            }
        } else {
            // Prevent multiple operators in a row essentially (basic check)
            // Or just allow user to type and fail on eval if invalid syntax
            // Let's add simple visual feedback logic.

            if (display.value === 'Error') {
                currentInput = '';
                display.value = '';
            }

            currentInput += value;
            display.value = currentInput;
        }
    });
});
