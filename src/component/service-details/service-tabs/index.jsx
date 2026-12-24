import { TabsBar } from "./styles";

const ServiceTabs = ({ tabs, activeTab, onSelectTab, ariaLabel }) => {
  if (!tabs.length) return null;

  return (
    <TabsBar aria-label={ariaLabel}>
      <div className="container">
        <div className="tabs-list" role="tablist">
          {tabs.map((tab) => {
            const isActive = activeTab === tab.id;

            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                className={`tab-btn ${isActive ? "active" : ""}`}
                onClick={() => onSelectTab(tab.id)}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>
    </TabsBar>
  );
};

export default ServiceTabs;
