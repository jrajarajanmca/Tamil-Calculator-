// Tamil Numeral Mapping
const tamilNumbers = {
    '0': '௦',
    '1': '௧',
    '2': '௨',
    '3': '௩',
    '4': '௪',
    '5': '௫',
    '6': '௬',
    '7': '௭',
    '8': '௮',
    '9': '௯'
};

const englishNumbers = {
    '௦': '0',
    '௧': '1',
    '௨': '2',
    '௩': '3',
    '௪': '4',
    '௫': '5',
    '௬': '6',
    '௭': '7',
    '௮': '8',
    '௯': '9'
};

// Calculator Class
class Calculator {
    constructor(previousOperandElement, currentOperandElement) {
        this.previousOperandElement = previousOperandElement;
        this.currentOperandElement = currentOperandElement;
        this.clear();
    }

    // Convert Tamil numbers to English for calculation
    convertTamilToEnglish(tamil) {
        let english = '';
        for (let char of tamil) {
            english += englishNumbers[char] || char;
        }
        return english;
    }

    // Convert English numbers to Tamil for display
    convertEnglishToTamil(english) {
        let tamil = '';
        for (let char of english.toString()) {
            tamil += tamilNumbers[char] || char;
        }
        return tamil;
    }

    // Clear calculator
    clear() {
        this.currentOperand = '';
        this.previousOperand = '';
        this.operation = undefined;
        this.updateDisplay();
    }

    // Delete last character
    delete() {
        this.currentOperand = this.currentOperand.toString().slice(0, -1);
        this.updateDisplay();
    }

    // Add number to current operand
    appendNumber(number) {
        if (number === '.' && this.currentOperand.includes('.')) return;
        
        const englishNumber = this.convertTamilToEnglish(number);
        this.currentOperand = this.currentOperand.toString() + englishNumber;
        this.updateDisplay();
    }

    // Divide percentage by 100
    appendPercent() {
        if (this.currentOperand === '') return;
        
        const englishCurrent = this.convertTamilToEnglish(this.currentOperand);
        this.currentOperand = (parseFloat(englishCurrent) / 100).toString();
        this.updateDisplay();
    }

    // Set operation
    chooseOperation(operation) {
        if (this.currentOperand === '') return;
        
        if (this.previousOperand !== '') {
            this.compute();
        }
        
        this.operation = operation;
        this.previousOperand = this.currentOperand;
        this.currentOperand = '';
        this.updateDisplay();
    }

    // Compute calculation
    compute() {
        let computation;
        const prev = parseFloat(this.convertTamilToEnglish(this.previousOperand));
        const current = parseFloat(this.convertTamilToEnglish(this.currentOperand));
        
        if (isNaN(prev) || isNaN(current)) return;
        
        switch (this.operation) {
            case '+':
                computation = prev + current;
                break;
            case '-':
                computation = prev - current;
                break;
            case '×':
                computation = prev * current;
                break;
            case '÷':
                if (current === 0) {
                    this.currentOperand = 'Error';
                    this.previousOperand = '';
                    this.operation = undefined;
                    this.updateDisplay();
                    return;
                }
                computation = prev / current;
                break;
            default:
                return;
        }
        
        this.currentOperand = computation.toString();
        this.operation = undefined;
        this.previousOperand = '';
        this.updateDisplay();
    }

    // Update display
    updateDisplay() {
        // Convert current operand to Tamil
        const currentDisplay = this.currentOperand === '' ? '௦' : 
                              this.convertEnglishToTamil(this.currentOperand);
        this.currentOperandElement.innerText = currentDisplay;

        // Display previous operand with operation
        if (this.operation != null) {
            const previousDisplay = this.convertEnglishToTamil(this.previousOperand);
            this.previousOperandElement.innerText = 
                `${previousDisplay} ${this.operation}`;
        } else {
            this.previousOperandElement.innerText = '';
        }
    }
}

// DOM Elements
const previousOperandElement = document.getElementById('previousOperand');
const currentOperandElement = document.getElementById('currentOperand');

// Initialize Calculator
const calculator = new Calculator(previousOperandElement, currentOperandElement);

// Button Event Listeners
const numberButtons = document.querySelectorAll('[data-number]');
const operationButtons = document.querySelectorAll('[data-operator]');
const actionButtons = document.querySelectorAll('[data-action]');

// Number buttons
numberButtons.forEach(button => {
    button.addEventListener('click', () => {
        calculator.appendNumber(button.dataset.number);
    });
});

// Operation buttons
operationButtons.forEach(button => {
    button.addEventListener('click', () => {
        calculator.chooseOperation(button.dataset.operator);
    });
});

// Action buttons
actionButtons.forEach(button => {
    button.addEventListener('click', () => {
        const action = button.dataset.action;
        
        if (action === 'clear') {
            calculator.clear();
        } else if (action === 'delete') {
            calculator.delete();
        } else if (action === 'percent') {
            calculator.appendPercent();
        } else if (action === 'equals') {
            calculator.compute();
        }
    });
});

// Keyboard support
document.addEventListener('keydown', (e) => {
    // Number keys
    if (e.key >= '0' && e.key <= '9') {
        calculator.appendNumber(e.key);
    }
    
    // Decimal point
    if (e.key === '.') {
        calculator.appendNumber(e.key);
    }
    
    // Operations
    if (e.key === '+') {
        calculator.chooseOperation('+');
    }
    if (e.key === '-') {
        calculator.chooseOperation('-');
    }
    if (e.key === '*') {
        calculator.chooseOperation('×');
    }
    if (e.key === '/') {
        e.preventDefault();
        calculator.chooseOperation('÷');
    }
    
    // Enter for equals
    if (e.key === 'Enter' || e.key === '=') {
        calculator.compute();
    }
    
    // Backspace for delete
    if (e.key === 'Backspace') {
        calculator.delete();
    }
    
    // Escape for clear
    if (e.key === 'Escape') {
        calculator.clear();
    }
});

// Prevent default behavior for some keys
document.addEventListener('keyup', (e) => {
    if (e.key === '/') {
        e.preventDefault();
    }
});
