// Единое хранилище Afya Familia.
// Без входа: данные в localStorage, только на этом устройстве.
// С входом через Google: данные в Supabase (схема afya_familia), доступ видят те, кому его дали.
// Все страницы работают только через AfyaDB, поэтому хранилище меняется здесь, а не в страницах.

const AfyaDB = (() => {
  const LOCAL_KEY = 'afya_members';
  const LOCAL_EPISODES_KEY = 'afya_episodes';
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

  function today() {
    const d = new Date();
    const pad = n => String(n).padStart(2, '0');
    return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate());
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

  // Локальное хранилище: члены семьи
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

  // Локальное хранилище: эпизоды
  function localEpisodesRead() {
    try {
      return JSON.parse(localStorage.getItem(LOCAL_EPISODES_KEY) || '[]');
    } catch (e) {
      return [];
    }
  }

  function localEpisodesWrite(list) {
    localStorage.setItem(LOCAL_EPISODES_KEY, JSON.stringify(list));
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
      const members = localRead();
      const member = { id: newLocalId(), ...row, owned: true };
      members.push(member);
      localWrite(members);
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
      const members = localRead();
      const i = members.findIndex(m => m.id === id);
      if (i < 0) throw new Error('Mwanafamilia hajapatikana');
      members[i] = { ...members[i], ...row };
      localWrite(members);
      return members[i];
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

  // Эпизоды болезней
  // episode: { id, member_id, kind: 'acute'|'chronic', title, data: {symptoms, tests, diagnosis, meds, pending, outcome}, started_at, ended_at }

  async function listEpisodes(memberId) {
    if (!(await getUser())) {
      return localEpisodesRead()
        .filter(e => e.member_id === memberId)
        .sort((a, b) => (b.started_at || '').localeCompare(a.started_at || ''));
    }
    const { data, error } = await requireClient()
      .from('illness_episodes').select('*')
      .eq('member_id', memberId).order('started_at', { ascending: false });
    if (error) throw error;
    return data;
  }

  async function getEpisode(id) {
    if (!(await getUser())) {
      return localEpisodesRead().find(e => e.id === id) || null;
    }
    const { data, error } = await requireClient()
      .from('illness_episodes').select('*').eq('id', id).maybeSingle();
    if (error) throw error;
    return data;
  }

  // Новый эпизод: kind = 'acute' для кнопки «Nimeugua»
  async function addEpisode(memberId, { kind = 'acute', title = '', data = {} } = {}) {
    const row = { member_id: memberId, kind, title: String(title).trim(), data, started_at: today() };
    if (!(await getUser())) {
      const list = localEpisodesRead();
      const ep = { id: newLocalId(), ...row, ended_at: null };
      list.push(ep);
      localEpisodesWrite(list);
      return ep;
    }
    const { data: saved, error } = await requireClient()
      .from('illness_episodes').insert(row).select().single();
    if (error) throw error;
    return saved;
  }

  // Изменить эпизод. patch может содержать title, data, kind, started_at, ended_at.
  async function updateEpisode(id, patch) {
    if (!(await getUser())) {
      const list = localEpisodesRead();
      const i = list.findIndex(e => e.id === id);
      if (i < 0) throw new Error('Ugonjwa haujapatikana');
      list[i] = { ...list[i], ...patch };
      localEpisodesWrite(list);
      return list[i];
    }
    const { data: saved, error } = await requireClient()
      .from('illness_episodes')
      .update({ ...patch, updated_at: new Date().toISOString() })
      .eq('id', id).select().single();
    if (error) throw error;
    return saved;
  }

  // «Nimepona»: закрыть эпизод датой сегодня
  async function endEpisode(id) {
    return updateEpisode(id, { ended_at: today() });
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
    listEpisodes, getEpisode, addEpisode, updateEpisode, endEpisode,
    migrateLocalToCloud
  };
})();
