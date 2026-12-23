// Языки интерфейса: суахили (по умолчанию) и английский.
// Выбор запоминается на устройстве. Тексты на страницах берутся через t(key),
// а статичные элементы помечаются атрибутом data-i18n="key".

const I18N = {
  sw: {
    lang_other: 'English',
    page_title_home: 'Afya Familia',
    page_title_member: 'Afya Familia — Mwanafamilia',
    page_title_settings: 'Afya Familia — Mipangilio',
    page_title_current: 'Afya Familia — Ugonjwa wa sasa',
    page_title_chronic: 'Afya Familia — Magonjwa sugu',
    app_name: 'Afya Familia',
    tagline: 'Familia yako, afya yao',
    footer: 'Imetengenezwa na Dkt. Maria Rukavishnikova',
    back: 'Rudi',
    settings: 'Mipangilio',
    login: 'Ingia kwa Google',
    logout: 'Toka',
    add_member: '+ Ongeza mwanafamilia',
    empty_list: 'Bado hakuna mwanafamilia.<br>Bonyeza kitufe hapa chini kuongeza.',
    status_cloud: 'Imehifadhiwa kwenye akaunti: {email}',
    status_local: 'Imehifadhiwa kwenye kifaa hiki tu',
    shared_with_you: 'Imeshirikiwa nawe',
    delete: 'Futa',
    delete_confirm: 'Futa mwanafamilia huyu?',
    delete_failed: 'Haikufutwa: {msg}',
    new_member: 'Mwanafamilia mpya',
    edit_member: 'Hariri mwanafamilia',
    label_name: 'Jina *',
    label_dob: 'Tarehe ya kuzaliwa *',
    label_gender: 'Jinsia',
    label_weight: 'Uzito (kg)',
    label_allergy: 'Mzio (kama upo)',
    placeholder_name: 'Jina la mwanafamilia',
    placeholder_allergy: 'Mfano: Penicillin',
    choose: '— Chagua —',
    gender_me: 'Mme',
    gender_ke: 'Mke',
    gender_boy: 'Mtoto wa kiume',
    gender_girl: 'Mtoto wa kike',
    cancel: 'Ghairi',
    save: 'Hifadhi',
    name_dob_required: 'Tafadhali andika jina na tarehe ya kuzaliwa.',
    save_failed: 'Haikuhifadhiwa: {msg}',
    login_failed: 'Kuingia hakufanikiwa: {msg}',
    migrated: 'Wanafamilia {n} wamehamishwa kwenye akaunti yako.',
    migrate_failed: 'Uhamishaji haukufanikiwa: {msg}',
    age_months: 'Miezi {n}',
    age_years: 'Miaka {n}',
    weight_value: 'kg {n}',
    allergy_line: 'Mzio: {v}',
    member_not_found: 'Mwanafamilia huyu hajapatikana.',
    back_to_list: 'Rudi kwenye orodha',
    shared_note: 'Umeshirikiwa taarifa hizi',
    info_age: 'Umri',
    info_gender: 'Jinsia',
    info_weight: 'Uzito',
    info_allergy: 'Mzio',
    none: 'Hakuna',
    edit: 'Hariri',
    sections: 'Sehemu',
    section_current: 'Ugonjwa wa sasa',
    section_chronic: 'Magonjwa sugu',
    section_acute: 'Magonjwa ya ghafla',
    soon: 'Inakuja hivi karibuni',
    load_failed: 'Imeshindwa kupakia: {msg}',
    settings_need_login: 'Ili kushiriki taarifa na familia, kwanza ingia kwa Google.',
    go_home: 'Nenda kwenye ukurasa wa kwanza',
    logged_as: 'Umeingia kama <strong>{email}</strong>. Ukimpa mtu ruhusa kwa barua pepe ya Google, ataona taarifa hizo akiingia kwenye programu.',
    my_members: 'Wanafamilia wangu',
    no_members_yet: 'Bado hujaongeza mwanafamilia.',
    nobody_access: 'Hakuna aliyeruhusiwa bado.',
    perm_read: 'Kusoma tu',
    perm_write: 'Kusoma na kuhariri',
    remove: 'Ondoa',
    remove_confirm: 'Ondoa ruhusa ya mtu huyu?',
    remove_failed: 'Haikuondolewa: {msg}',
    email_placeholder: 'Barua pepe ya Google',
    give_access: 'Mpe ruhusa',
    invalid_email: 'Andika barua pepe sahihi.',
    // Ugonjwa wa sasa
    cur_title: 'Ugonjwa wa sasa',
    sec_symptoms: 'Dalili',
    sec_tests: 'Uchunguzi',
    sec_diagnosis: 'Utambuzi',
    sec_meds: 'Dawa anazotumia sasa',
    sec_pending: 'Bado haijafanywa',
    sec_outcome: 'Matokeo ya ugonjwa',
    no_info: 'Hakuna taarifa bado',
    cur_edit_soon: 'Hariri maelezo — inakuja hivi karibuni',
    cur_archive_soon: 'Hifadhi kwenye kumbukumbu — inakuja hivi karibuni',
    // Magonjwa sugu
    chronic_title: 'Magonjwa sugu',
    search_disease: 'Tafuta ugonjwa...',
    disease_sickle: 'Sickle cell (ugonjwa wa damu)',
    disease_food_allergy: 'Mzio wa chakula',
    disease_epilepsy: 'Kifafa (epilepsy)',
    no_match: 'Hakuna ugonjwa unaolingana'
  },
  en: {
    lang_other: 'Kiswahili',
    page_title_home: 'Afya Familia',
    page_title_member: 'Afya Familia — Family member',
    page_title_settings: 'Afya Familia — Settings',
    page_title_current: 'Afya Familia — Current illness',
    page_title_chronic: 'Afya Familia — Chronic conditions',
    app_name: 'Afya Familia',
    tagline: 'Your family, their health',
    footer: 'Made by Dr. Maria Rukavishnikova',
    back: 'Back',
    settings: 'Settings',
    login: 'Sign in with Google',
    logout: 'Sign out',
    add_member: '+ Add family member',
    empty_list: 'No family members yet.<br>Press the button below to add one.',
    status_cloud: 'Saved to account: {email}',
    status_local: 'Saved on this device only',
    shared_with_you: 'Shared with you',
    delete: 'Delete',
    delete_confirm: 'Delete this family member?',
    delete_failed: 'Could not delete: {msg}',
    new_member: 'New family member',
    edit_member: 'Edit family member',
    label_name: 'Name *',
    label_dob: 'Date of birth *',
    label_gender: 'Gender',
    label_weight: 'Weight (kg)',
    label_allergy: 'Allergy (if any)',
    placeholder_name: 'Family member name',
    placeholder_allergy: 'e.g. Penicillin',
    choose: '— Select —',
    gender_me: 'Man (adult)',
    gender_ke: 'Woman (adult)',
    gender_boy: 'Boy',
    gender_girl: 'Girl',
    cancel: 'Cancel',
    save: 'Save',
    name_dob_required: 'Please enter a name and date of birth.',
    save_failed: 'Could not save: {msg}',
    login_failed: 'Sign-in failed: {msg}',
    migrated: '{n} family members moved to your account.',
    migrate_failed: 'Migration failed: {msg}',
    age_months: '{n} months',
    age_years: '{n} years',
    weight_value: '{n} kg',
    allergy_line: 'Allergy: {v}',
    member_not_found: 'This family member was not found.',
    back_to_list: 'Back to the list',
    shared_note: 'This information is shared with you',
    info_age: 'Age',
    info_gender: 'Gender',
    info_weight: 'Weight',
    info_allergy: 'Allergy',
    none: 'None',
    edit: 'Edit',
    sections: 'Sections',
    section_current: 'Current illness',
    section_chronic: 'Chronic conditions',
    section_acute: 'Acute illness',
    soon: 'Coming soon',
    load_failed: 'Could not load: {msg}',
    settings_need_login: 'To share information with family, first sign in with Google.',
    go_home: 'Go to the home page',
    logged_as: 'You are signed in as <strong>{email}</strong>. When you give someone access by their Google email, they will see this information when they sign in to the app.',
    my_members: 'My family members',
    no_members_yet: 'You have not added any family members yet.',
    nobody_access: 'Nobody has access yet.',
    perm_read: 'Read only',
    perm_write: 'Read and edit',
    remove: 'Remove',
    remove_confirm: 'Remove this person\'s access?',
    remove_failed: 'Could not remove: {msg}',
    email_placeholder: 'Google email',
    give_access: 'Give access',
    invalid_email: 'Enter a valid email.',
    // Current illness
    cur_title: 'Current illness',
    sec_symptoms: 'Symptoms',
    sec_tests: 'Tests',
    sec_diagnosis: 'Diagnosis',
    sec_meds: 'Medicines being taken',
    sec_pending: 'Not done yet',
    sec_outcome: 'Outcome',
    no_info: 'No information yet',
    cur_edit_soon: 'Edit details — coming soon',
    cur_archive_soon: 'Save to archive — coming soon',
    // Chronic conditions
    chronic_title: 'Chronic conditions',
    search_disease: 'Search for a condition...',
    disease_sickle: 'Sickle cell disease',
    disease_food_allergy: 'Food allergy',
    disease_epilepsy: 'Epilepsy',
    no_match: 'No matching condition'
  }
};

const LANG_KEY = 'afya_lang';
let currentLang = localStorage.getItem(LANG_KEY) === 'en' ? 'en' : 'sw';

// Перевод строки по ключу. {name} в тексте заменяется значениями из vars.
function t(key, vars) {
  let s = (I18N[currentLang] && I18N[currentLang][key]) || I18N.sw[key] || key;
  if (vars) {
    Object.keys(vars).forEach(k => {
      s = s.split('{' + k + '}').join(vars[k]);
    });
  }
  return s;
}

// Заполняет все помеченные элементы текущего языка.
function applyLang() {
  document.documentElement.lang = currentLang === 'en' ? 'en' : 'sw';

  document.querySelectorAll('[data-i18n]').forEach(el => {
    el.innerHTML = t(el.dataset.i18n);
  });
  document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
    el.placeholder = t(el.dataset.i18nPlaceholder);
  });

  const titleEl = document.querySelector('title[data-i18n]');
  if (titleEl) document.title = t(titleEl.dataset.i18n);

  const btn = document.getElementById('lang-toggle');
  if (btn) {
    btn.textContent = t('lang_other');
    if (!btn.dataset.bound) {
      btn.addEventListener('click', () => {
        localStorage.setItem(LANG_KEY, currentLang === 'sw' ? 'en' : 'sw');
        // Страницы собираются динамически, поэтому проще перезагрузить их на новом языке.
        window.location.reload();
      });
      btn.dataset.bound = '1';
    }
  }
}

applyLang();
