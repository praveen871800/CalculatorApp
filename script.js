const display = {
  previous: document.querySelector('.previous-operand'),
  current: document.querySelector('.current-operand')
};

let currentOperand = '0';
let previousOperand = '';
let operator = null;
let shouldResetScreen = false;

function updateDisplay() {
  display.current.textContent = currentOperand;
  display.previous.textContent = previousOperand + (operator ? ` ${getOperatorSymbol(operator)}` : '');
}

function getOperatorSymbol(op) {
  const symbols = { '/': '÷', '*': '×', '-': '−', '+': '+' };
  return symbols[op] || op;
}

function inputNumber(num) {
  if (shouldResetScreen) {
    currentOperand = num;
    shouldResetScreen = false;
  } else {
    currentOperand = currentOperand === '0' ? num : currentOperand + num;
  }
  updateDisplay();
}

function inputDecimal() {
  if (shouldResetScreen) {
    currentOperand = '0.';
    shouldResetScreen = false;
  } else if (!currentOperand.includes('.')) {
    currentOperand += '.';
  }
  updateDisplay();
}

function setOperator(op) {
  if (operator && !shouldResetScreen) {
    calculate();
  }
  previousOperand = currentOperand;
  operator = op;
  shouldResetScreen = true;
  updateDisplay();
}

function calculate() {
  if (!operator || shouldResetScreen) return;
  
  const prev = parseFloat(previousOperand);
  const curr = parseFloat(currentOperand);
  
  if (isNaN(prev) || isNaN(curr)) return;
  
  let result;
  switch (operator) {
    case '+': result = prev + curr; break;
    case '-': result = prev - curr; break;
    case '*': result = prev * curr; break;
    case '/': result = curr === 0 ? 'Error' : prev / curr; break;
    default: return;
  }
  
  currentOperand = result === 'Error' ? result : parseFloat(result.toFixed(10)).toString();
  previousOperand = '';
  operator = null;
  shouldResetScreen = true;
  updateDisplay();
}

function clear() {
  currentOperand = '0';
  previousOperand = '';
  operator = null;
  shouldResetScreen = false;
  updateDisplay();
}

function deleteChar() {
  if (currentOperand.length === 1 || currentOperand === 'Error') {
    currentOperand = '0';
  } else {
    currentOperand = currentOperand.slice(0, -1);
  }
  updateDisplay();
}

// Event listeners
document.querySelector('.buttons').addEventListener('click', (e) => {
  const btn = e.target.closest('.btn');
  if (!btn) return;
  
  const action = btn.dataset.action;
  const value = btn.dataset.value;
  
  switch (action) {
    case 'number': inputNumber(value); break;
    case 'operator': setOperator(value); break;
    case 'decimal': inputDecimal(); break;
    case 'calculate': calculate(); break;
    case 'clear': clear(); break;
    case 'delete': deleteChar(); break;
  }
});

// Keyboard support
document.addEventListener('keydown', (e) => {
  if (e.key >= '0' && e.key <= '9') inputNumber(e.key);
  else if (e.key === '.') inputDecimal();
  else if (['+', '-', '*', '/'].includes(e.key)) setOperator(e.key);
  else if (e.key === 'Enter' || e.key === '=') calculate();
  else if (e.key === 'Escape') clear();
  else if (e.key === 'Backspace') deleteChar();
});
