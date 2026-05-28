import { Home, Search, Heart, Bell, User } from 'lucide-react';
import { useDispatch, useSelector } from 'react-redux';
import { RootState } from '../store';
import { setActiveTab, TabType } from '../store/uiSlice';
import styles from './BottomNav.module.scss';

export default function BottomNav() {
  const dispatch = useDispatch();
  const activeTab = useSelector((state: RootState) => state.ui.activeTab);
  const matches = useSelector((state: RootState) => state.matches.matches);

  // Count pending or connected matches as badge indicators
  const pendingCount = matches.filter(m => m.status === 'connected').length;

  const tabs = [
    { id: 'home' as TabType, label: 'Trang chủ', icon: Home },
    { id: 'explore' as TabType, label: 'Khám phá', icon: Search },
    { id: 'matches' as TabType, label: 'Yêu thích', icon: Heart, badge: pendingCount },
    { id: 'profile' as TabType, label: 'Cá nhân', icon: User }
  ];

  return (
    <nav className={styles.bottomNav} id="bottom-navigation-bar">
      {tabs.map(tab => {
        const Icon = tab.icon;
        const isActive = activeTab === tab.id;

        return (
          <button
            key={tab.id}
            id={`nav-tab-${tab.id}`}
            className={`${styles.navItem} ${isActive ? styles.active : ''}`}
            onClick={() => dispatch(setActiveTab(tab.id))}
          >
            <div className={styles.iconWrapper}>
              <Icon size={20} />
              {tab.badge && tab.badge > 0 ? (
                <span className={styles.badge}>{tab.badge}</span>
              ) : null}
            </div>
            <span className={styles.label}>{tab.label}</span>
          </button>
        );
      })}
    </nav>
  );
}
