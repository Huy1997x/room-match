import { ShieldCheck, Bell, Settings, Search, Sliders, ChevronLeft } from 'lucide-react';
import { useDispatch, useSelector } from 'react-redux';
import { RootState } from '../store';
import { setSubView, setActiveTab, setShowFilters } from '../store/uiSlice';
import styles from './Header.module.scss';

export default function Header() {
  const dispatch = useDispatch();
  const { activeTab, activeSubView } = useSelector((state: RootState) => state.ui);

  // If we are deep in a sub-view (Booking Success, Chat conversation etc.), we display a back arrow!
  const showBackButton = 
    activeSubView === 'chat_room' || 
    activeSubView === 'booking_success' || 
    activeSubView === 'edit_profile';

  const handleBack = () => {
    if (activeSubView === 'chat_room') {
      dispatch(setSubView('main'));
      dispatch(setActiveTab('matches'));
    } else if (activeSubView === 'booking_success') {
      dispatch(setSubView('main'));
      dispatch(setActiveTab('home'));
    } else if (activeSubView === 'edit_profile') {
      dispatch(setSubView('main'));
      dispatch(setActiveTab('profile'));
    }
  };

  if (activeSubView === 'welcome') {
    return (
      <header className={styles.header}>
        <div className={styles.brand}>
          <ShieldCheck size={22} className={styles.icon} />
          <h1>RoomMatch</h1>
        </div>
      </header>
    );
  }

  if (activeSubView === 'questionnaire') {
    return (
      <header className={styles.header}>
        <div className={styles.brand}>
          <ShieldCheck size={22} className={styles.icon} />
          <h1>RoomMatch</h1>
        </div>
        <div className={styles.title}>Tiêu chí tìm phòng</div>
        <div className={styles.actions}>
          <button 
            className={styles.actionButton} 
            title="Thông báo"
            onClick={() => dispatch(setActiveTab('notifications'))}
            id="header-notif-button-quest"
          >
            <Bell size={18} />
            <span className={styles.badge} />
          </button>
        </div>
      </header>
    );
  }

  return (
    <header className={styles.header}>
      {showBackButton ? (
        <button className={styles.actionButton} onClick={handleBack} id="header-back-button">
          <ChevronLeft size={20} />
        </button>
      ) : (
        <div className={styles.brand} onClick={() => dispatch(setActiveTab('home'))}>
          <ShieldCheck size={22} className={styles.icon} />
          <h1>RoomMatch</h1>
        </div>
      )}

      {/* Dynamic Titles */}
      {!showBackButton && (
        <>
          {activeTab === 'explore' && <div className={styles.title}>Chọn khu vực</div>}
        </>
      )}

      {showBackButton && (
        <div className={styles.title}>
          {activeSubView === 'chat_room' && 'Trò chuyện'}
          {activeSubView === 'booking_success' && 'Hoàn tất gửi yêu cầu'}
          {activeSubView === 'edit_profile' && 'Chỉnh sửa thông tin'}
        </div>
      )}

      {/* Dynamic Actions */}
      <div className={styles.actions}>
        {activeTab === 'home' && activeSubView === 'main' && (
          <>
            <button 
              className={styles.actionButton} 
              title="Thông báo"
              onClick={() => dispatch(setActiveTab('notifications'))}
              id="header-notif-button-home"
            >
              <Bell size={18} />
              <span className={styles.badge} />
            </button>
          </>
        )}

        {activeTab === 'matches' && !showBackButton && (
          <button className={styles.actionButton} title="Tìm kiếm">
            <Search size={18} />
          </button>
        )}

        {activeTab === 'explore' && !showBackButton && (
          <button 
            className={styles.actionButton} 
            title="Thông báo"
            onClick={() => dispatch(setActiveTab('notifications'))}
            id="header-notif-button-explore"
          >
            <Bell size={18} />
          </button>
        )}

        {activeTab === 'profile' && !showBackButton && (
          <button 
            className={styles.actionButton} 
            onClick={() => dispatch(setSubView('edit_profile'))}
            title="Cài đặt hồ sơ"
            id="header-profile-settings"
          >
            <Settings size={18} />
          </button>
        )}
      </div>
    </header>
  );
}
