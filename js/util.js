// Общие вспомогательные функции.

// Подпись пола по коду из базы. Текст берётся на текущем языке.
function genderLabel(code) {
  const keys = { 'me': 'gender_me', 'ke': 'gender_ke', 'mtoto-m': 'gender_boy', 'mtoto-k': 'gender_girl' };
  return keys[code] ? t(keys[code]) : '—';
}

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
    return t('age_months', { n: months });
  }
  return t('age_years', { n: age });
}

function getInitial(name) {
  return name ? name.charAt(0).toUpperCase() : '?';
}

function getParam(name) {
  return new URLSearchParams(window.location.search).get(name);
}
