import { useState, useMemo, useRef } from 'react'
import { DB, NORMAS } from './data'
import styles from './App.module.css'

const BADGE_COLORS = {
  M:    { bg: '#0c2240', color: '#93bcff', border: '#1e3a6e' },
  MF:   { bg: '#0d3d25', color: '#7de8b8', border: '#1a5c3a' },
  UNC:  { bg: '#3d2800', color: '#ffc864', border: '#5c3c00' },
  UNF:  { bg: '#3d1a00', color: '#ffaa70', border: '#5c2800' },
  UNEF: { bg: '#3d1020', color: '#ff9090', border: '#5c1a30' },
  UNJF: { bg: '#2d1f5e', color: '#c4b5fd', border: '#4c3a8e' },
  BSW:  { bg: '#1a2d1a', color: '#86efac', border: '#2d5c2d' },
  BSF:  { bg: '#2d2200', color: '#fde68a', border: '#5c4400' },
}

function fmt3(v) { return v.toFixed(3) }
function fmt2(v) { return v.toFixed(2) }

function NormaBadge({ n }) {
  const c = BADGE_COLORS[n] || BADGE_COLORS.M
  return (
    <span style={{
      display: 'inline-block', padding: '2px 8px', borderRadius: 4,
      fontSize: 11, fontWeight: 600, letterSpacing: '0.03em',
      background: c.bg, color: c.color, border: '1px solid ' + c.border,
      whiteSpace: 'nowrap',
    }}>{n}</span>
  )
}

export default function App() {
  const [query, setQuery] = useState('')
  const inputRef = useRef(null)

  const rows = useMemo(() => {
    const q = query.toLowerCase().trim()
    if (!q) return DB
    return DB.filter(r =>
      r.des.toLowerCase().includes(q) ||
      r.n.toLowerCase().includes(q) ||
      String(r.mm).includes(q) ||
      (r.tpi && String(r.tpi).includes(q))
    )
  }, [query])

  return (
    <div className={styles.layout}>

      <header className={styles.header}>
        <div className={styles.brand}>
          <span className={styles.brandIcon}>O</span>
          <span className={styles.brandTitle}>Biblioteca de Roscas</span>
          <span className={styles.brandSub}>ISO · ASME · BS</span>
        </div>

        <div className={styles.searchWrap}>
          <span className={styles.searchIcon}>?</span>
          <input
            ref={inputRef}
            className={styles.search}
            placeholder="Escribe una rosca... M8 / 1/2 UNC / BSW / 6.35 ..."
            value={query}
            onChange={e => setQuery(e.target.value)}
            autoFocus
          />
          {query && (
            <button
              className={styles.clearBtn}
              onClick={() => { setQuery(''); inputRef.current && inputRef.current.focus() }}
            >x</button>
          )}
        </div>

        <div className={styles.meta}>
          <span className={styles.countBadge}>{rows.length} resultado{rows.length !== 1 ? 's' : ''}</span>
          <span className={styles.normaBadges}>
            {NORMAS.map(n => <NormaBadge key={n} n={n} />)}
          </span>
        </div>
      </header>

      <div className={styles.tableWrap}>
        <table className={styles.table}>
          <thead>
            <tr>
              <th className={styles.th}>Norma</th>
              <th className={styles.th}>Designacion</th>
              <th className={styles.th}>O nom. (mm)</th>
              <th className={styles.th}>Paso (TPI)</th>
              <th className={styles.th}>Paso (mm)</th>
              <th className={styles.thDrill}>O TALADRADO PREVIO (mm)</th>
            </tr>
          </thead>
          <tbody>
            {rows.length === 0 ? (
              <tr>
                <td colSpan={6} className={styles.empty}>
                  <div className={styles.emptyMsg}>Sin resultados para "{query}"</div>
                  <button className={styles.emptyReset} onClick={() => setQuery('')}>Ver todas</button>
                </td>
              </tr>
            ) : rows.map((r, i) => (
              <tr key={i} className={styles.row}>
                <td className={styles.td}><NormaBadge n={r.n} /></td>
                <td className={styles.td + ' ' + styles.tdNom}>{r.des}</td>
                <td className={styles.td + ' ' + styles.mono}>{fmt3(r.mm)}</td>
                <td className={styles.td + ' ' + styles.mono + ' ' + styles.muted}>
                  {r.tpi ? r.tpi + ' h/\u0022' : '—'}
                </td>
                <td className={styles.td + ' ' + styles.mono}>{fmt3(r.p)}</td>
                <td className={styles.tdDrill}>
                  <span className={styles.drillVal}>{fmt2(r.drill)}</span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
