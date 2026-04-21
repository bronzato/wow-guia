import { useState, useEffect } from 'react';

interface Realm {
  name: string;
  slug: string;
  status: 'UP' | 'DOWN' | 'UNKNOWN';
  hasQueue: boolean;
  population: string;
}

interface Affix {
  id: number;
  name: string;
  description: string;
  icon: string;
  wowhead_url: string;
}

interface SourceResult<T> {
  ok: boolean;
  data?: T;
  error?: string;
}

interface StatusData {
  affixes: SourceResult<Affix[]>;
  realms: SourceResult<Realm[]>;
}

const POPULATION_LABEL: Record<string, string> = {
  HIGH: 'Alta',
  FULL: 'Lotado',
  MEDIUM: 'Média',
  LOW: 'Baixa',
  OFFLINE: 'Offline',
  UNKNOWN: '—',
};

const POPULATION_COLOR: Record<string, string> = {
  HIGH: 'text-yellow-400',
  FULL: 'text-red-400',
  MEDIUM: 'text-green-400',
  LOW: 'text-blue-400',
  OFFLINE: 'text-red-500',
  UNKNOWN: 'text-muted',
};

function StatusDot({ status }: { status: Realm['status'] }) {
  const colors = {
    UP: 'bg-green-500 shadow-[0_0_6px_rgba(34,197,94,0.8)]',
    DOWN: 'bg-red-500 shadow-[0_0_6px_rgba(239,68,68,0.8)]',
    UNKNOWN: 'bg-zinc-500',
  };
  return (
    <span
      className={`inline-block w-2 h-2 rounded-full flex-shrink-0 ${colors[status]}`}
      title={status}
    />
  );
}

function SkeletonRow() {
  return (
    <div className="flex items-center gap-3 py-2.5 border-b border-midnight-border/40 last:border-0">
      <div className="w-2 h-2 rounded-full bg-midnight-elevated animate-pulse flex-shrink-0" />
      <div className="flex-1 h-3 bg-midnight-elevated rounded animate-pulse" />
      <div className="w-12 h-3 bg-midnight-elevated rounded animate-pulse" />
    </div>
  );
}

function AffixIcon({ icon, name }: { icon: string; name: string }) {
  const src = `https://assets.rpglogs.com/img/warcraft/abilities/${icon}.jpg`;
  return (
    <img
      src={src}
      alt={name}
      width={40}
      height={40}
      className="rounded-md border border-midnight-border/60 flex-shrink-0"
      onError={(e) => {
        (e.target as HTMLImageElement).style.display = 'none';
      }}
    />
  );
}

export default function LiveStatus() {
  const [data, setData] = useState<StatusData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api/status')
      .then((r) => r.json())
      .then((d: StatusData) => setData(d))
      .catch(() =>
        setData({
          affixes: { ok: false, error: 'Falha na conexão' },
          realms: { ok: false, error: 'Falha na conexão' },
        })
      )
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
      {/* ── Realm Status ── */}
      <div className="bg-midnight-surface border border-midnight-border rounded-xl overflow-hidden">
        <div className="px-5 py-4 border-b border-midnight-border flex items-center gap-2.5">
          <span className="relative flex h-2.5 w-2.5">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75" />
            <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-green-500" />
          </span>
          <h3 className="font-display text-sm uppercase tracking-widest text-arcane-300">
            Status dos Reinos BR
          </h3>
          <span className="ml-auto text-xs text-muted">Região US</span>
        </div>

        <div className="px-5 py-3">
          {loading ? (
            Array.from({ length: 5 }).map((_, i) => <SkeletonRow key={i} />)
          ) : !data?.realms?.ok || !data.realms.data ? (
            <div className="py-6 text-center space-y-2">
              <p className="text-sm text-muted">Não foi possível carregar o status dos reinos.</p>
              <p className="text-xs text-muted/60">Verifique as credenciais da API Blizzard no portal dev.battle.net</p>
            </div>
          ) : (
            data.realms.data.map((realm) => (
              <div
                key={realm.slug}
                className="flex items-center gap-3 py-2.5 border-b border-midnight-border/40 last:border-0"
              >
                <StatusDot status={realm.status} />

                <span className="flex-1 text-sm text-starlight font-medium">{realm.name}</span>

                {realm.hasQueue && (
                  <span className="text-xs bg-yellow-500/15 text-yellow-400 border border-yellow-500/30 px-1.5 py-0.5 rounded">
                    Fila
                  </span>
                )}

                {/* Mostra população apenas quando o reino está Online */}
                {realm.status === 'UP' && realm.population !== 'UNKNOWN' && (
                  <span className={`text-xs font-medium ${POPULATION_COLOR[realm.population] ?? 'text-muted'}`}>
                    {POPULATION_LABEL[realm.population] ?? realm.population}
                  </span>
                )}

                <span
                  className={`text-xs font-semibold min-w-[52px] text-right ${
                    realm.status === 'UP'
                      ? 'text-green-400'
                      : realm.status === 'DOWN'
                      ? 'text-red-400'
                      : 'text-muted'
                  }`}
                >
                  {realm.status === 'UP' ? 'Online' : realm.status === 'DOWN' ? 'Offline' : '—'}
                </span>
              </div>
            ))
          )}
        </div>

        <div className="px-5 py-2 border-t border-midnight-border/40 flex justify-end">
          <span className="text-xs text-muted">Atualiza a cada 5 min</span>
        </div>
      </div>

      {/* ── M+ Affixes ── */}
      <div className="bg-midnight-surface border border-midnight-border rounded-xl overflow-hidden">
        <div className="px-5 py-4 border-b border-midnight-border flex items-center gap-2.5">
          <svg className="w-4 h-4 text-arcane-400" viewBox="0 0 24 24" fill="currentColor">
            <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
          </svg>
          <h3 className="font-display text-sm uppercase tracking-widest text-arcane-300">
            Afixos da Semana — M+
          </h3>
        </div>

        <div className="px-5 py-4 space-y-3">
          {loading ? (
            Array.from({ length: 3 }).map((_, i) => (
              <div key={i} className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-md bg-midnight-elevated animate-pulse flex-shrink-0" />
                <div className="flex-1 space-y-1.5">
                  <div className="h-3 bg-midnight-elevated rounded animate-pulse w-24" />
                  <div className="h-2.5 bg-midnight-elevated rounded animate-pulse w-full" />
                  <div className="h-2.5 bg-midnight-elevated rounded animate-pulse w-3/4" />
                </div>
              </div>
            ))
          ) : !data?.affixes?.ok || !data.affixes.data?.length ? (
            <p className="text-sm text-muted py-4 text-center">
              {data?.affixes?.error ?? 'Afixos indisponíveis'}
            </p>
          ) : (
            data.affixes.data.map((affix) => (
              <a
                key={affix.id}
                href={affix.wowhead_url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-start gap-3 group rounded-lg p-2 -mx-2 hover:bg-midnight-elevated transition-colors"
              >
                <AffixIcon icon={affix.icon} name={affix.name} />
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-semibold text-starlight group-hover:text-arcane-300 transition-colors">
                    {affix.name}
                  </p>
                  <p className="text-xs text-muted leading-relaxed line-clamp-2 mt-0.5">
                    {affix.description}
                  </p>
                </div>
              </a>
            ))
          )}
        </div>

        {!loading && data?.affixes?.data?.length ? (
          <div className="px-5 py-2 border-t border-midnight-border/40">
            <a
              href="https://raider.io/mythic-plus"
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs text-arcane-400 hover:text-arcane-300 transition-colors"
            >
              Ver rotação completa no Raider.io →
            </a>
          </div>
        ) : null}
      </div>
    </div>
  );
}
