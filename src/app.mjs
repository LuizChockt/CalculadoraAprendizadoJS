import { calculate, formatResult } from './calculator.mjs';

const form = document.querySelector('#calculator');
const input = document.querySelector('#expression');
const result = document.querySelector('#result');
const message = document.querySelector('#message');
const historyList = document.querySelector('#history');
const clearHistory = document.querySelector('#clear-history');
const emptyHistory = historyList.firstElementChild;
let answer = null;

function clearError() {
  input.removeAttribute('aria-invalid');
  message.textContent = 'Enter no campo ou = para calcular · Esc limpa';
}

function inputChanged() {
  answer = null;
  result.textContent = '—';
  clearError();
}

function reset() {
  input.value = '';
  result.textContent = '0';
  answer = null;
  clearError();
}

function append(value) {
  const start = input.selectionStart ?? input.value.length;
  const end = input.selectionEnd ?? start;
  if (input.value.length - (end - start) + value.length > input.maxLength) return;
  input.setRangeText(value, start, end, 'end');
  inputChanged();
}

function showResult(value) {
  answer = value;
  result.textContent = formatResult(value);
  clearError();
}

function remember(expression, value) {
  const item = document.createElement('li');
  const button = document.createElement('button');
  button.type = 'button';
  button.textContent = `${expression} = ${formatResult(value)}`;
  button.setAttribute('aria-label', `Reutilizar ${button.textContent}`);
  button.addEventListener('click', () => {
    input.value = expression;
    showResult(value);
    input.focus();
    input.setSelectionRange(expression.length, expression.length);
  });
  item.append(button);
  emptyHistory.remove();
  historyList.prepend(item);
  if (historyList.childElementCount > 5) historyList.lastElementChild.remove();
  clearHistory.hidden = false;
}

clearHistory.addEventListener('click', () => {
  historyList.replaceChildren(emptyHistory);
  clearHistory.hidden = true;
  input.focus();
});

function evaluate() {
  try {
    showResult(calculate(input.value));
    remember(input.value, answer);
  } catch (error) {
    answer = null;
    result.textContent = '—';
    message.textContent = error.message;
    input.setAttribute('aria-invalid', 'true');
  }
}

form.addEventListener('submit', (event) => { event.preventDefault(); evaluate(); });
form.addEventListener('click', (event) => {
  const button = event.target.closest('button');
  if (!button) return;
  if (button.dataset.value) append(button.dataset.value);
  if (button.dataset.action === 'clear') reset();
  if (button.dataset.action === 'backspace') {
    const start = input.selectionStart ?? input.value.length;
    const end = input.selectionEnd ?? start;
    input.setRangeText('', start === end ? Math.max(0, start - 1) : start, end, 'end');
    inputChanged();
  }
});
input.addEventListener('input', inputChanged);
document.addEventListener('keydown', (event) => {
  if (event.ctrlKey || event.metaKey || event.altKey) return;
  if (event.key === 'Escape') { event.preventDefault(); reset(); return; }
  if (event.key === '=') { event.preventDefault(); evaluate(); return; }
  if (event.target === input) return;
  if (/^[\d.,()+\-*/−×÷]$/.test(event.key)) { event.preventDefault(); append(event.key); }
});
document.querySelector('#copy').addEventListener('click', async () => {
  if (answer === null) { message.textContent = 'Calcule um resultado antes de copiar.'; return; }
  try {
    await navigator.clipboard.writeText(formatResult(answer, { useGrouping: false }));
    message.textContent = 'Resultado copiado.';
  } catch {
    message.textContent = 'Seleciona o resultado para copiar neste navegador.';
  }
});
