import type { BillingInfo } from '../types';

interface Props {
  billingInfo: BillingInfo | null;
  loading: boolean;
  onPlatformLogin: () => void;
}

function formatTokens(count: number): string {
  if (count >= 1_000_000) return `${(count / 1_000_000).toFixed(1)}M`;
  if (count >= 1_000) return `${(count / 1_000).toFixed(1)}K`;
  return String(count);
}

export function ApiCosts({ billingInfo, loading, onPlatformLogin }: Props) {
  if (loading && !billingInfo) {
    return (
      <div className="section">
        <div className="section-title">API Credit</div>
        <div className="loading">Loading...</div>
      </div>
    );
  }

  // Admin API data available — show last 7 days cost and token usage
  if (billingInfo?.admin) {
    const { todayCostUsd, todayTokens } = billingInfo.admin;

    return (
      <div className="section" style={{ paddingTop: 8, paddingBottom: 8 }}>
        <div className="section-title">API Credit</div>

        <div style={{
          background: 'var(--bg-tertiary)',
          borderRadius: 10,
          padding: 14,
          textAlign: 'center'
        }}>
          {/* Last 7 days cost */}
          <div style={{
            fontSize: 26,
            fontWeight: 400,
            color: 'var(--text-primary)',
            marginBottom: 2,
            letterSpacing: '-0.5px'
          }}>
            US${todayCostUsd.toFixed(2)}
          </div>
          <div style={{
            fontSize: 11,
            color: 'var(--text-muted)',
            marginBottom: 10
          }}>
            Last 7 Days (updates daily)
          </div>

          {/* Token breakdown */}
          <div style={{
            display: 'flex',
            justifyContent: 'space-around',
            borderTop: '1px solid var(--border)',
            paddingTop: 10,
          }}>
            <div style={{ textAlign: 'center' }}>
              <div style={{ fontSize: 14, fontWeight: 500, color: 'var(--text-primary)' }}>
                {formatTokens(todayTokens.input)}
              </div>
              <div style={{ fontSize: 9, color: 'var(--text-muted)' }}>Input</div>
            </div>
            <div style={{ textAlign: 'center' }}>
              <div style={{ fontSize: 14, fontWeight: 500, color: 'var(--text-primary)' }}>
                {formatTokens(todayTokens.output)}
              </div>
              <div style={{ fontSize: 9, color: 'var(--text-muted)' }}>Output</div>
            </div>
            <div style={{ textAlign: 'center' }}>
              <div style={{ fontSize: 14, fontWeight: 500, color: 'var(--text-primary)' }}>
                {formatTokens(todayTokens.cached)}
              </div>
              <div style={{ fontSize: 9, color: 'var(--text-muted)' }}>Cached</div>
            </div>
            <div style={{ textAlign: 'center' }}>
              <div style={{ fontSize: 14, fontWeight: 500, color: 'var(--accent)' }}>
                {formatTokens(todayTokens.total)}
              </div>
              <div style={{ fontSize: 9, color: 'var(--text-muted)' }}>Total</div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // No admin key — show login prompt if no billing info from scraper
  if (!billingInfo || billingInfo.creditBalance === null) {
    return (
      <div className="section" style={{ paddingTop: 8, paddingBottom: 8 }}>
        <div className="section-title">API Credit</div>
        <div style={{
          background: 'var(--bg-tertiary)',
          borderRadius: 10,
          padding: 12,
          textAlign: 'center'
        }}>
          <p style={{ color: 'var(--text-secondary)', marginBottom: 10, fontSize: 11 }}>
            Login to Claude Platform to see your API credit balance
          </p>
          <button className="btn btn-primary" onClick={onPlatformLogin} style={{ fontSize: 11, padding: '5px 10px' }}>
            Login to Platform
          </button>
        </div>
      </div>
    );
  }

  // Scraped billing data fallback (no admin key, but logged into platform)
  return (
    <div className="section" style={{ paddingTop: 8, paddingBottom: 8 }}>
      <div className="section-title">API Credit</div>

      {/* Credit Balance Card */}
      <div style={{
        background: 'var(--bg-tertiary)',
        borderRadius: 10,
        padding: 14,
        textAlign: 'center'
      }}>
        <div style={{
          fontSize: 26,
          fontWeight: 400,
          color: 'var(--text-primary)',
          marginBottom: 4,
          letterSpacing: '-0.5px'
        }}>
          US${billingInfo.creditBalance.toFixed(2)}
        </div>
        <div style={{
          fontSize: 11,
          color: 'var(--text-muted)'
        }}>
          Remaining Balance
        </div>
      </div>
    </div>
  );
}
