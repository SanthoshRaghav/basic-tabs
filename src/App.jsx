import React, { useState } from 'react';
import './App.css';

const TABS = [
  { id: 1, label: 'Tab 1', content: 'Content from Tab 1' },
  { id: 2, label: 'Tab 2', content: 'Content from Tab 2' },
  { id: 3, label: 'Tab 3', content: 'Content from Tab 3' },
];

export default function App() {
  return (
    <div className="container">
      <Tabs tabs={TABS} />
    </div>
  );
}

const Tabs = React.memo(({ tabs }) => {
  const [activeTab, setActiveTab] = useState(tabs[0]?.id);
  const active = tabs.find((tab) => tab.id === activeTab);

  return (
    <>
      <div className="tabs">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            className={`tab btn${activeTab === tab.id ? ' active' : ''}`}
            onClick={() => setActiveTab(tab.id)}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <div className="content">{active.content}</div>
    </>
  );
});
