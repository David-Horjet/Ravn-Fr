import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { addAgent, setCreating } from '@/store/slices/agentsSlice';
import { addToast } from '@/store/slices/uiSlice';
import { AppLayout } from '@/components/layout/AppLayout';
import { PageContainer } from '@/components/shared/PageContainer';
import { SectionHeader } from '@/components/shared/SectionHeader';
import { STRATEGY_PRESETS, RISK_PRESETS } from '@/lib/constants';
import { useAppDispatch } from '@/store/hooks';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Slider } from '@/components/ui/slider';
import { Tooltip } from '@/components/ui/tooltip';
import { api } from '@/lib/api';

type Template = 'conservative' | 'balanced' | 'aggressive';

const CreateAgent: React.FC = () => {
  const dispatch = useAppDispatch();
  const router = useRouter();

  const [name, setName] = useState('');
  const [template, setTemplate] = useState<Template>('balanced');
  const [loading, setLoading] = useState(false);

  const [momentum, setMomentum] = useState(STRATEGY_PRESETS.balanced.signalWeights.momentum * 100);
  const [volume, setVolume] = useState(STRATEGY_PRESETS.balanced.signalWeights.volume * 100);
  const [sentiment, setSentiment] = useState(STRATEGY_PRESETS.balanced.signalWeights.sentiment * 100);
  const [volatility, setVolatility] = useState(STRATEGY_PRESETS.balanced.signalWeights.volatility * 100);
  const [threshold, setThreshold] = useState(STRATEGY_PRESETS.balanced.signalThreshold * 100);

  const [leverage, setLeverage] = useState<number>(RISK_PRESETS.balanced.leverage);
  const [stopLoss, setStopLoss] = useState<number>(RISK_PRESETS.balanced.stopLoss);
  const [takeProfit, setTakeProfit] = useState<number>(RISK_PRESETS.balanced.takeProfit);

  const applyPreset = (t: Template) => {
    setTemplate(t);
    const sp = STRATEGY_PRESETS[t];
    const rp = RISK_PRESETS[t];
    setMomentum(sp.signalWeights.momentum * 100);
    setVolume(sp.signalWeights.volume * 100);
    setSentiment(sp.signalWeights.sentiment * 100);
    setVolatility(sp.signalWeights.volatility * 100);
    setThreshold(sp.signalThreshold * 100);
    setLeverage(rp.leverage);
    setStopLoss(rp.stopLoss);
    setTakeProfit(rp.takeProfit);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const payload = {
        name,
        strategy: {
          template,
          signalWeights: {
            momentum: momentum / 100,
            volume: volume / 100,
            sentiment: sentiment / 100,
            volatility: volatility / 100,
          },
          signalThreshold: threshold / 100,
          tradingPairs: ['SOL/USDC'],
        },
        risk: {
          leverage,
          stopLoss,
          takeProfit,
          maxPositionSize: 25,
          maxDailyLoss: 7,
        },
      };
      const agent = await api.post<any>('/agents', payload);
      dispatch(addAgent(agent));
      dispatch(addToast({ type: 'success', message: `Agent "${name}" created` }));
      router.push(`/agents/${agent.id}`);
    } catch (err: any) {
      dispatch(addToast({ type: 'error', message: err.message || 'Failed to create agent' }));
    } finally {
      setLoading(false);
    }
  };

  return (
    <AppLayout>
      <PageContainer maxWidth="md">
        <SectionHeader title="Create Agent" description="Configure your AI trading agent" />

        <form onSubmit={handleSubmit} className="space-y-8">
          {/* Agent Name */}
          <Card padding="lg">
            <h3 className="text-h3 mb-4">Identity</h3>
            <Input
              label="Agent Name"
              placeholder="e.g. Alpha Momentum"
              value={name}
              onChange={e => setName(e.target.value)}
              required
            />
          </Card>

          {/* Strategy Presets */}
          <Card padding="lg">
            <div className="flex items-center gap-2 mb-4">
              <h3 className="text-h3">Strategy</h3>
              <Tooltip content="Choose a preset or customize signal weights" />
            </div>

            <div className="grid grid-cols-3 gap-3 mb-6">
              {(['conservative', 'balanced', 'aggressive'] as Template[]).map(t => (
                <button
                  key={t}
                  type="button"
                  onClick={() => applyPreset(t)}
                  className={`
                    px-4 py-3 rounded text-sm font-medium border transition-all duration-100
                    ${template === t
                      ? 'border-primary bg-primary-muted text-primary'
                      : 'border-border bg-surface text-text-secondary hover:border-border-hover'
                    }
                  `}
                >
                  <span className="capitalize">{t}</span>
                </button>
              ))}
            </div>

            <div className="space-y-5">
              <Slider label="Momentum Weight" value={momentum} onChange={setMomentum} min={0} max={100} unit="%" hint="Price movement analysis weight" />
              <Slider label="Volume Weight" value={volume} onChange={setVolume} min={0} max={100} unit="%" hint="Trading volume analysis weight" />
              <Slider label="Sentiment Weight" value={sentiment} onChange={setSentiment} min={0} max={100} unit="%" hint="Market sentiment analysis weight" />
              <Slider label="Volatility Weight" value={volatility} onChange={setVolatility} min={0} max={100} unit="%" hint="Price volatility analysis weight" />
              <Slider label="Signal Threshold" value={threshold} onChange={setThreshold} min={10} max={100} unit="%" hint="Minimum combined signal strength to execute trade" />
            </div>
          </Card>

          {/* Risk */}
          <Card padding="lg">
            <div className="flex items-center gap-2 mb-4">
              <h3 className="text-h3">Risk Management</h3>
              <Tooltip content="Controls risk exposure per trade and daily limits" />
            </div>

            <div className="space-y-5">
              <Slider label="Leverage" value={leverage} onChange={setLeverage} min={1} max={10} step={1} unit="x" hint="Position size multiplier" />
              <Slider label="Stop Loss" value={stopLoss} onChange={setStopLoss} min={1} max={50} unit="%" hint="Maximum loss per trade before auto-close" />
              <Slider label="Take Profit" value={takeProfit} onChange={setTakeProfit} min={1} max={100} unit="%" hint="Target profit per trade to auto-close" />
            </div>
          </Card>

          <div className="flex justify-end gap-3">
            <Button type="button" variant="secondary" onClick={() => router.push('/dashboard')}>
              Cancel
            </Button>
            <Button type="submit" loading={loading} cutCorner size="lg" disabled={!name.trim()}>
              Create Agent
            </Button>
          </div>
        </form>
      </PageContainer>
    </AppLayout>
  );
};

export default CreateAgent;
