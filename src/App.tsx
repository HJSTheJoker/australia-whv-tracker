import { useState } from 'react';
import { Layout } from './components/Layout';
import { SavingsForm } from './components/forms/SavingsForm';
import { MovingCostsForm } from './components/forms/MovingCostsForm';
import { PRGoalsForm } from './components/forms/PRGoalsForm';
import { SavingsProgress } from './components/dashboards/SavingsProgress';
import { SavingsChart } from './components/charts/SavingsChart';
import { CostComparison } from './components/dashboards/CostComparison';
import { PRPathway } from './components/dashboards/PRPathway';
import { Timeline } from './components/dashboards/Timeline';
import { CurrencyProvider } from './contexts/CurrencyContext';
import { useLocalStorage, useDarkMode, clearAllData } from './hooks/useLocalStorage';
import {
  DEFAULT_SAVINGS_PROFILE,
  DEFAULT_MOVING_COSTS,
  DEFAULT_PR_PROGRESS,
  DEFAULT_POINTS_INPUTS,
  type SavingsProfile,
  type MovingCosts,
  type PRProgress,
  type PointsInputs,
} from './types';

type Tab = 'overview' | 'costs' | 'comparison' | 'pr';

function App() {
  const [isDarkMode, toggleDarkMode] = useDarkMode();
  const [activeTab, setActiveTab] = useState<Tab>('overview');

  const [savingsProfile, setSavingsProfile] = useLocalStorage<SavingsProfile>(
    'savingsProfile',
    DEFAULT_SAVINGS_PROFILE
  );
  const [movingCosts, setMovingCosts] = useLocalStorage<MovingCosts>(
    'movingCosts',
    DEFAULT_MOVING_COSTS
  );
  const [prProgress, setPrProgress] = useLocalStorage<PRProgress>(
    'prProgress',
    DEFAULT_PR_PROGRESS
  );
  const [pointsInputs, setPointsInputs] = useLocalStorage<PointsInputs>(
    'pointsInputs',
    DEFAULT_POINTS_INPUTS
  );

  const handleReset = () => {
    if (window.confirm('Are you sure you want to reset all data?')) {
      clearAllData();
      setSavingsProfile(DEFAULT_SAVINGS_PROFILE);
      setMovingCosts(DEFAULT_MOVING_COSTS);
      setPrProgress(DEFAULT_PR_PROGRESS);
      setPointsInputs(DEFAULT_POINTS_INPUTS);
    }
  };

  const tabs: { id: Tab; label: string }[] = [
    { id: 'overview', label: 'Overview' },
    { id: 'costs', label: 'Moving Costs' },
    { id: 'comparison', label: 'Cost of Living' },
    { id: 'pr', label: 'PR Pathway' },
  ];

  return (
    <CurrencyProvider>
      <Layout
        isDarkMode={isDarkMode}
        onToggleDarkMode={toggleDarkMode}
        onReset={handleReset}
      >
        {/* Tabs - Pill Style */}
        <div className="mb-8">
          <nav className="inline-flex p-1.5 bg-gray-100 dark:bg-[#1E293B] rounded-2xl gap-1 overflow-x-auto hide-scrollbar">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`
                  py-2.5 px-5 text-sm font-semibold rounded-xl whitespace-nowrap transition-all duration-200
                  ${activeTab === tab.id
                    ? 'bg-white dark:bg-[#334155] text-primary shadow-sm'
                    : 'text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white'
                  }
                `}
              >
                {tab.label}
              </button>
            ))}
          </nav>
        </div>

        {/* Tab Content */}
        {activeTab === 'overview' && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Left Column - Forms */}
            <div className="space-y-6">
              <SavingsForm profile={savingsProfile} onChange={setSavingsProfile} />
            </div>

            {/* Middle Column - Progress & Chart */}
            <div className="space-y-6">
              <SavingsProgress profile={savingsProfile} costs={movingCosts} />
              <SavingsChart profile={savingsProfile} costs={movingCosts} />
            </div>

            {/* Right Column - Timeline */}
            <div>
              <Timeline
                profile={savingsProfile}
                costs={movingCosts}
                progress={prProgress}
              />
            </div>
          </div>
        )}

        {activeTab === 'costs' && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <MovingCostsForm costs={movingCosts} onChange={setMovingCosts} />
            <div className="space-y-6">
              <SavingsProgress profile={savingsProfile} costs={movingCosts} />
              <div className="card">
                <div className="card-header">
                  <h2 className="text-lg font-semibold">Cost Tips</h2>
                </div>
                <div className="card-body space-y-4 text-sm text-gray-600 dark:text-gray-400">
                  <div>
                    <p className="font-medium text-gray-900 dark:text-white">Flights</p>
                    <p>Book 2-3 months ahead for best prices. Consider stopovers in Singapore or Dubai to break up the journey.</p>
                  </div>
                  <div>
                    <p className="font-medium text-gray-900 dark:text-white">HR License</p>
                    <p>You'll need to convert your UK license first, then upgrade to HR class. Some FIFO companies provide training.</p>
                  </div>
                  <div>
                    <p className="font-medium text-gray-900 dark:text-white">Accommodation</p>
                    <p>Consider hostels initially (~$30-40/night) or share houses. Facebook groups like "Perth Backpackers" are great for finding rooms.</p>
                  </div>
                  <div>
                    <p className="font-medium text-gray-900 dark:text-white">Health Insurance</p>
                    <p>OVHC is mandatory for WHV holders. Compare providers - Bupa, Medibank, and Allianz are popular options.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'comparison' && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <CostComparison />
            <div className="space-y-6">
              <div className="card">
                <div className="card-header">
                  <h2 className="text-lg font-semibold">FIFO Lifestyle</h2>
                </div>
                <div className="card-body space-y-4 text-sm text-gray-600 dark:text-gray-400">
                  <p>
                    FIFO (Fly-In Fly-Out) work significantly changes your cost structure:
                  </p>
                  <ul className="list-disc list-inside space-y-2">
                    <li><strong>Accommodation:</strong> Provided on-site during roster</li>
                    <li><strong>Meals:</strong> Breakfast, lunch, and dinner included</li>
                    <li><strong>Transport:</strong> Flights to/from site usually covered</li>
                    <li><strong>Entertainment:</strong> Gym, recreation facilities on-site</li>
                  </ul>
                  <p>
                    A typical 2/1 roster (2 weeks on, 1 week off) means you only need
                    accommodation in Perth for about 33% of the year, and food costs drop dramatically.
                  </p>
                  <div className="bg-secondary/10 p-3 rounded-lg">
                    <p className="font-medium text-secondary">
                      Potential savings: $1,500-2,500/month compared to regular Perth work
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'pr' && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="space-y-6">
              <PRGoalsForm inputs={pointsInputs} onChange={setPointsInputs} />
            </div>
            <div className="space-y-6">
              <PRPathway
                progress={prProgress}
                pointsInputs={pointsInputs}
                onProgressChange={setPrProgress}
              />
            </div>
          </div>
        )}
      </Layout>
    </CurrencyProvider>
  );
}

export default App;
