export const prerender = false;

import type { APIRoute } from 'astro';

// ─────────────────────────────────────────────────────────────
//  Constantes
// ─────────────────────────────────────────────────────────────
const OAUTH_URL = 'https://oauth.battle.net/token';
const API_BASE  = 'https://us.api.blizzard.com';
const NAMESPACE = 'dynamic-us';

// IDs descobertos via slug lookup em 2026-04-21 — pré-cacheados
const BR_REALMS = [
  { slug: 'azralon',   connectedRealmId: 3209, name: 'Azralon'   },
  { slug: 'gallywix',  connectedRealmId: 3234, name: 'Gallywix'  },
  { slug: 'goldrinn',  connectedRealmId: 3207, name: 'Goldrinn'  },
  { slug: 'nemesis',   connectedRealmId: 3208, name: 'Nemesis'   },
  { slug: 'tol-barad', connectedRealmId: 3208, name: 'Tol Barad' },
] as const;

// ─────────────────────────────────────────────────────────────
//  Cache em memória (persiste enquanto o processo Node roda)
// ─────────────────────────────────────────────────────────────
interface TokenCache {
  token: string;
  expiresAt: number; // ms epoch
}

let _tokenCache: TokenCache | null = null;

// ─────────────────────────────────────────────────────────────
//  Token — Client Credentials sem interação do usuário
// ─────────────────────────────────────────────────────────────
async function getAccessToken(): Promise<string> {
  const now = Date.now();

  // 1️⃣  Cache ainda válido (com 5 min de margem antes de expirar)
  if (_tokenCache && now < _tokenCache.expiresAt - 300_000) {
    return _tokenCache.token;
  }

  // 2️⃣  Token manual no .env (útil para testes enquanto as credenciais OAuth
  //     ainda não estão corretas — obtido em develop.battle.net → Test)
  const manualToken = import.meta.env.BLIZZARD_TOKEN as string | undefined;
  if (manualToken) {
    console.info('[Blizzard] Usando BLIZZARD_TOKEN manual do .env');
    // Assume que o token manual dura 24h a partir de agora
    _tokenCache = { token: manualToken, expiresAt: now + 86_400_000 };
    return manualToken;
  }

  // 3️⃣  Client Credentials Flow — nenhuma interação do usuário necessária
  const clientId     = import.meta.env.BLIZZARD_CLIENT_ID as string;
  const clientSecret = import.meta.env.BLIZZARD_CLIENT_SECRET as string;

  if (!clientId || !clientSecret) {
    throw new Error('Configure BLIZZARD_CLIENT_ID e BLIZZARD_CLIENT_SECRET no .env');
  }

  const creds = Buffer.from(`${clientId}:${clientSecret}`).toString('base64');

  const res = await fetch(OAUTH_URL, {
    method: 'POST',
    headers: {
      Authorization:  `Basic ${creds}`,
      'Content-Type': 'application/x-www-form-urlencoded',
    },
    body: 'grant_type=client_credentials',
  });

  if (!res.ok) {
    const body = await res.text();
    console.error(`[Blizzard OAuth] ${res.status}: ${body}`);
    throw new Error(`OAuth falhou (${res.status}): ${body}`);
  }

  const data = await res.json() as { access_token: string; expires_in: number };
  _tokenCache = {
    token:     data.access_token,
    expiresAt: now + data.expires_in * 1000,
  };

  console.info(`[Blizzard] Novo token obtido, expira em ${data.expires_in}s`);
  return data.access_token;
}

// ─────────────────────────────────────────────────────────────
//  Cache de status por connected realm ID (evita duplicatas)
//  Tol Barad e Nemesis compartilham o mesmo connected realm #3208
// ─────────────────────────────────────────────────────────────
const _connectedRealmCache = new Map<number, {
  status: 'UP' | 'DOWN' | 'UNKNOWN';
  hasQueue: boolean;
  population: string;
}>();

async function fetchConnectedRealmStatus(connectedRealmId: number, token: string) {
  if (_connectedRealmCache.has(connectedRealmId)) {
    return _connectedRealmCache.get(connectedRealmId)!;
  }

  const res = await fetch(
    `${API_BASE}/data/wow/connected-realm/${connectedRealmId}?namespace=${NAMESPACE}`,
    { headers: { Authorization: `Bearer ${token}` } }
  );

  if (!res.ok) throw new Error(`Connected Realm ${connectedRealmId}: HTTP ${res.status}`);

  const data = await res.json() as {
    status:     { type: string };
    has_queue:  boolean;
    population: { type: string };
  };

  const result = {
    status:     (data.status?.type ?? 'UNKNOWN') as 'UP' | 'DOWN' | 'UNKNOWN',
    hasQueue:   data.has_queue ?? false,
    population: data.population?.type ?? 'UNKNOWN',
  };

  _connectedRealmCache.set(connectedRealmId, result);
  return result;
}

async function getRealmStatus(realm: typeof BR_REALMS[number], token: string) {
  try {
    const status = await fetchConnectedRealmStatus(realm.connectedRealmId, token);
    return { name: realm.name, slug: realm.slug, connectedRealmId: realm.connectedRealmId, ...status };
  } catch (err) {
    console.warn(`[Blizzard] Falha ao buscar ${realm.slug}:`, err);
    return {
      name:             realm.name,
      slug:             realm.slug,
      connectedRealmId: realm.connectedRealmId,
      status:           'UNKNOWN' as const,
      hasQueue:         false,
      population:       'UNKNOWN',
    };
  }
}

// ─────────────────────────────────────────────────────────────
//  Afixos M+ via Raider.io (API pública, sem auth)
// ─────────────────────────────────────────────────────────────
async function getAffixes() {
  const res = await fetch('https://raider.io/api/v1/mythic-plus/affixes?region=us&locale=pt_BR');
  if (!res.ok) throw new Error(`Raider.io: ${res.status}`);
  const data = await res.json() as {
    affix_details: Array<{
      id: number; name: string; description: string; icon: string; wowhead_url: string;
    }>;
  };
  return data.affix_details ?? [];
}

// ─────────────────────────────────────────────────────────────
//  Handler da rota GET /api/status
// ─────────────────────────────────────────────────────────────
export const GET: APIRoute = async () => {
  // Afixos e token em paralelo — fontes independentes
  const [tokenResult, affixesResult] = await Promise.allSettled([
    getAccessToken(),
    getAffixes(),
  ]);

  // ── Afixos ──────────────────────────────────────────────
  const affixes =
    affixesResult.status === 'fulfilled'
      ? { ok: true  as const, data: affixesResult.value }
      : { ok: false as const, error: String((affixesResult as PromiseRejectedResult).reason) };

  // ── Status dos reinos (só se temos token) ───────────────
  let realms: { ok: boolean; data?: unknown[]; error?: string };

  if (tokenResult.status === 'fulfilled') {
    const token = tokenResult.value;
    // Limpa o cache de connected realms para dados frescos nesta requisição
    _connectedRealmCache.clear();
    // Busca todos os reinos em paralelo (reinos no mesmo connected realm usam o cache interno)
    const realmResults = await Promise.all(
      BR_REALMS.map(realm => getRealmStatus(realm, token))
    );
    realms = { ok: true, data: realmResults };
  } else {
    const errMsg = String((tokenResult as PromiseRejectedResult).reason);
    console.error('[/api/status] Token:', errMsg);
    realms = { ok: false, error: errMsg };
  }

  return new Response(JSON.stringify({ affixes, realms }), {
    headers: {
      'Content-Type':  'application/json',
      'Cache-Control': 'public, s-maxage=120, stale-while-revalidate=60',
    },
  });
};
