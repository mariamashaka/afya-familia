// Единое хранилище Afya Familia.
// Без входа: данные в localStorage, только на этом устройстве.
// С входом через Google: данные в Supabase, доступ видят те, кому его дали в настройках.
// Все страницы работают только через AfyaDB, поэтому хранилище меняется здесь, а не в страницах.

const AfyaDB = (() => {
  const LOCAL_KEY = 'afya_members';
  const MIGRATED_KEY = 'afya_migrated_v1';
  let client = null;

  function getClient() {
    if (client) return client;
    if (!window.supabase || AFYA_CONFIG.SUPABASE_URL.includes('YOUR-PROJECT')) return null;
    client = window.supabase.createClient(AFYA_CONFIG.SUPABASE_URL, AFYA_CONFIG.SUPABASE_ANON_KEY, {
      db: { schema: AFYA_CONFIG.SUPABASE_SCHEMA || 'public' }
    });
    return client;
  }

  function requireClient() {
    const c = getClient();
    if (!c) throw new Error('Supabase ni haijasanidiwa (js/config.js)');
    return c;
  }

  function newLocalId() {
    return Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
  }

  function normalize(data) {
    return {
      name: String(data.name || '').trim(),
      dob: data.dob || null,
      gender: data.gender || null,
      weight: data.weight === '' || data.weight == null ? null : Number(data.weight),
      allergy: String(data.allergy || '').trim() || null
    };
  }

  // Локальное хранилище
  function localRead() {
    let list;
    try {
      list = JSON.parse(localStorage.getItem(LOCAL_KEY) || '[]');
    } catch (e) {
      list = [];
    }
    let changed = false;
    list = list.map(m => {
      if (m.id) return m;
      changed = true;
      return { ...m, id: newLocalId() };
    });
    if (changed) localWrite(list);
    return list;
  }

  function localWrite(list) {
    localStorage.setItem(LOCAL_KEY, JSON.stringify(list));
  }

  // Вход
  async function getUser() {
    const c = getClient();
    if (!c) return null;
    const { data } = await c.auth.getSession();
    return data.session ? data.session.user : null;
  }

  async function signIn() {
    const c = requireClient();
    const { error } = await c.auth.signInWithOAuth({
      provider: 'google',
      options: { redirectTo: window.location.href.split('?')[0] }
    });
    if (error) throw error;
  }

  async function signOut() {
    const c = getClient();
    if (c) await c.auth.signOut();
  }

  // Члены семьи
  async function list() {
    const user = await getUser();
    if (!user) {
      return localRead().map(m => ({ ...m, owned: true }));
    }
    const { data, error } = await requireClient()
      .from('members').select('*').order('created_at');
    if (error) throw error;
    return data.map(m => ({ ...m, owned: m.owner_id === user.id }));
  }

  async function get(id) {
    return (await list()).find(m => m.id === id) || null;
  }

  async function add(data) {
    const row = normalize(data);
    if (!(await getUser())) {
      const list = localRead();
      const member = { id: newLocalId(), ...row, owned: true };
      list.push(member);
      localWrite(list);
      return member;
    }
    const { data: saved, error } = await requireClient()
      .from('members').insert(row).select().single();
    if (error) throw error;
    return saved;
  }

  async function update(id, data) {
    const row = normalize(data);
    if (!(await getUser())) {
      const list = localRead();
      const i = list.findIndex(m => m.id === id);
      if (i < 0) throw new Error('Mwanafamilia hajapatikana');
      list[i] = { ...list[i], ...row };
      localWrite(list);
      return list[i];
    }
    const { data: saved, error } = await requireClient()
      .from('members')
      .update({ ...row, updated_at: new Date().toISOString() })
      .eq('id', id).select().single();
    if (error) throw error;
    return saved;
  }

  async function remove(id) {
    if (!(await getUser())) {
      localWrite(localRead().filter(m => m.id !== id));
      return;
    }
    const { error } = await requireClient().from('members').delete().eq('id', id);
    if (error) throw error;
  }

  // Доступы
  async function listShares(memberId) {
    const { data, error } = await requireClient()
      .from('member_shares').select('*').eq('member_id', memberId).order('created_at');
    if (error) throw error;
    return data;
  }

  async function addShare(memberId, email, permission) {
    const { error } = await requireClient().from('member_shares').insert({
      member_id: memberId,
      shared_email: email.trim().toLowerCase(),
      permission
    });
    if (error) throw error;
  }

  async function removeShare(shareId) {
    const { error } = await requireClient().from('member_shares').delete().eq('id', shareId);
    if (error) throw error;
  }

  // Перенос локальных данных в облако при первом входе на этом устройстве.
  // Локальная копия остаётся как резервная. Возвращает число перенесённых записей.
  async function migrateLocalToCloud() {
    if (!(await getUser()) || localStorage.getItem(MIGRATED_KEY)) return 0;
    const rows = localRead()
      .map(normalize)
      .filter(r => r.name);
    if (rows.length) {
      const { error } = await requireClient().from('members').insert(rows);
      if (error) throw error;
    }
    localStorage.setItem(MIGRATED_KEY, '1');
    return rows.length;
  }

  return {
    getUser, signIn, signOut,
    list, get, add, update, remove,
    listShares, addShare, removeShare,
    migrateLocalToCloud
  };
})();
