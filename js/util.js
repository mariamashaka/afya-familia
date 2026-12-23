// Общие вспомогательные функции.

const GENDER_LABELS = {
  'me': 'Mme',
  'ke': 'Mke',
  'mtoto-m': 'Mtoto wa kiume',
  'mtoto-k': 'Mtoto wa kike'
};

// Экранирует текст перед вставкой в HTML, чтобы имя или аллергия не ломали страницу.
function escapeHtml(text) {
  return String(text ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

// Возраст: до 2 лет в месяцах, дальше в годах.
function calcAge(dob) {
  if (!dob) return '';
  const today = new Date();
  const birth = new Date(dob);
  let age = today.getFullYear() - birth.getFullYear();
  const m = today.getMonth() - birth.getMonth();
  if (m < 0 || (m === 0 && today.getDate() < birth.getDate())) age--;
  if (age < 2) {
    const months = (today.getFullYear() - birth.getFullYear()) * 12 + today.getMonth() - birth.getMonth();
    return 'Miezi ' + months;
  }
  return 'Miaka ' + age;
}

function getInitial(name) {
  return name ? name.charAt(0).toUpperCase() : '?';
}

function getParam(name) {
  return new URLSearchParams(window.location.search).get(name);
}
