// Единое хранилище Afya Familia.
// Сейчас это localStorage. Все страницы работают с данными только через AfyaDB,
// поэтому позже хранилище можно поменять (например, на IndexedDB), не трогая страницы.

const AfyaDB = (() => {
  const KEY = 'afya_members';

  function newId() {
    return Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
  }

  function writeAll(list) {
    localStorage.setItem(KEY, JSON.stringify(list));
  }

  // Читает всех членов семьи. Старые записи без id получают id один раз.
  // Это важно: раньше ссылки строились по индексу в массиве, и после удаления они ломались.
  function readAll() {
    let list;
    try {
      list = JSON.parse(localStorage.getItem(KEY) || '[]');
    } catch (e) {
      list = [];
    }
    let changed = false;
    list = list.map(m => {
      if (!m.id) {
        changed = true;
        return { ...m, id: newId() };
      }
      return m;
    });
    if (changed) writeAll(list);
    return list;
  }

  function getMember(id) {
    return readAll().find(m => m.id === id) || null;
  }

  function addMember(data) {
    const list = readAll();
    const member = { id: newId(), ...data };
    list.push(member);
    writeAll(list);
    return member;
  }

  function deleteMember(id) {
    writeAll(readAll().filter(m => m.id !== id));
  }

  return { readAll, getMember, addMember, deleteMember };
})();
