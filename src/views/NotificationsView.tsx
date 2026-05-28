import { useState } from 'react';
import { useDispatch } from 'react-redux';
import { 
  ArrowLeft, 
  Home, 
  Heart, 
  ShieldCheck, 
  Bell, 
  Compass,
  CheckCheck
} from 'lucide-react';
import { setActiveTab, showToast } from '../store/uiSlice';
import styles from './NotificationsView.module.scss';

interface NotificationItem {
  id: string;
  type: 'room_match' | 'request_accepted' | 'identity_verified' | 'complete_profile';
  title: string;
  subtext: string;
  time: string;
  isUnread: boolean;
}

export default function NotificationsView() {
  const dispatch = useDispatch();

  const [notifications, setNotifications] = useState<NotificationItem[]>([
    {
      id: 'notif_1',
      type: 'room_match',
      title: 'Phòng mới phù hợp với bạn',
      subtext: 'Một căn hộ Studio tại Quận 1 vừa được đăng tải, khớp với 95% tiêu chí của bạn.',
      time: '2 phút trước',
      isUnread: true
    },
    {
      id: 'notif_2',
      type: 'request_accepted',
      title: 'Yêu cầu đã được chấp nhận',
      subtext: 'Chủ nhà Minh Tuấn đã chấp nhận yêu cầu xem phòng của bạn. Hãy kiểm tra tin nhắn.',
      time: '1 giờ trước',
      isUnread: true
    },
    {
      id: 'notif_3',
      type: 'identity_verified',
      title: 'Danh tính đã xác minh',
      subtext: 'Chúc mừng! Hồ sơ của bạn đã được xác minh thành công. Tăng 40% khả năng kết nối.',
      time: 'Hôm qua',
      isUnread: false
    },
    {
      id: 'notif_4',
      type: 'complete_profile',
      title: 'Nhắc nhở hoàn thiện hồ sơ',
      subtext: 'Thêm ảnh đại diện rõ nét để nhận được nhiều lượt kết đôi hơn từ cộng đồng RoomMatch.',
      time: '2 ngày trước',
      isUnread: false
    }
  ]);

  const handleMarkAllAsRead = () => {
    const hasUnread = notifications.some(n => n.isUnread);
    if (!hasUnread) {
      dispatch(showToast({ message: 'Tất cả thông báo đã được đọc!', type: 'info' }));
      return;
    }

    setNotifications(prev => prev.map(n => ({ ...n, isUnread: false })));
    dispatch(showToast({ message: 'Đã đánh dấu tất cả là đã đọc!', type: 'success' }));
  };

  const handleNotificationClick = (id: string, item: NotificationItem) => {
    // Optionally mark single as read
    setNotifications(prev => prev.map(n => n.id === id ? { ...n, isUnread: false } : n));
    
    if (item.type === 'room_match') {
      dispatch(showToast({ message: 'Đang mở phòng ghép đôi phù hợp nhất...', type: 'info' }));
      dispatch(setActiveTab('explore'));
    } else if (item.type === 'request_accepted') {
      dispatch(setActiveTab('matches'));
    } else if (item.type === 'complete_profile') {
      dispatch(setActiveTab('profile'));
    }
  };

  const handlePrimeLearnMore = () => {
    dispatch(showToast({ 
      message: 'Tính năng RoomMatch Prime độc quyền đang được phát triển và sẽ sớm ra mắt!', 
      type: 'success' 
    }));
  };

  const renderIcon = (type: NotificationItem['type']) => {
    switch (type) {
      case 'room_match':
        return (
          <div className={`${styles.iconCircle} ${styles.roomMatchIcon}`}>
            <Home size={18} className={styles.iconBlue} />
          </div>
        );
      case 'request_accepted':
        return (
          <div className={`${styles.iconCircle} ${styles.requestAcceptedIcon}`}>
            <Heart size={18} className={styles.iconGreen} />
          </div>
        );
      case 'identity_verified':
        return (
          <div className={`${styles.iconCircle} ${styles.identityVerifiedIcon}`}>
            <ShieldCheck size={18} className={styles.iconIndigo} />
          </div>
        );
      case 'complete_profile':
        return (
          <div className={`${styles.iconCircle} ${styles.completeProfileIcon}`}>
            <Bell size={18} className={styles.iconGray} />
          </div>
        );
    }
  };

  const todayNotifs = notifications.filter(n => n.type === 'room_match' || n.type === 'request_accepted');
  const pastNotifs = notifications.filter(n => n.type === 'identity_verified' || n.type === 'complete_profile');

  return (
    <div className={styles.notifContainer} id="notifications-view-container">
      
      {/* 1. Header Area conforming strictly to filter screen layout */}
      <header className={styles.navigationHeader} id="notifications-top-header">
        <button 
          className={styles.backBtn} 
          onClick={() => dispatch(setActiveTab('home'))}
          title="Quay lại trang chủ"
          id="btn-notif-back"
        >
          <ArrowLeft size={20} />
        </button>
        
        <span className={styles.navTitle}>Thông báo</span>
        
        <button 
          className={styles.markReadBtn} 
          onClick={handleMarkAllAsRead}
          title="Đánh dấu tất cả là đã đọc"
          id="btn-mark-all-read"
        >
          <CheckCheck size={20} />
        </button>
      </header>

      {/* 2. Scrollable notification items body */}
      <div className={styles.scrollContent}>
        
        {/* Section: HÔM NAY */}
        {todayNotifs.length > 0 && (
          <section className={styles.notifSection}>
            <h4 className={styles.sectionHeading}>HÔM NAY</h4>
            <div className={styles.cardsList}>
              {todayNotifs.map(item => (
                <div 
                  key={item.id} 
                  className={`${styles.notifCard} ${item.isUnread ? styles.unread : ''}`}
                  onClick={() => handleNotificationClick(item.id, item)}
                  id={`notif-card-${item.id}`}
                >
                  {renderIcon(item.type)}
                  
                  <div className={styles.cardInfo}>
                    <div className={styles.cardHeaderRow}>
                      <span className={styles.cardTitle}>{item.title}</span>
                      <span className={styles.cardTime}>{item.time}</span>
                    </div>
                    <p className={styles.cardSubtext}>{item.subtext}</p>
                  </div>

                  {item.isUnread && (
                    <div className={styles.unreadDot} />
                  )}
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Section: TRƯỚC ĐÓ */}
        {pastNotifs.length > 0 && (
          <section className={styles.notifSection}>
            <h4 className={styles.sectionHeading}>TRƯỚC ĐÓ</h4>
            <div className={styles.cardsList}>
              {pastNotifs.map(item => (
                <div 
                  key={item.id} 
                  className={`${styles.notifCard} ${item.isUnread ? styles.unread : ''}`}
                  onClick={() => handleNotificationClick(item.id, item)}
                  id={`notif-card-${item.id}`}
                >
                  {renderIcon(item.type)}
                  
                  <div className={styles.cardInfo}>
                    <div className={styles.cardHeaderRow}>
                      <span className={styles.cardTitle}>{item.title}</span>
                      <span className={styles.cardTime}>{item.time}</span>
                    </div>
                    <p className={styles.cardSubtext}>{item.subtext}</p>
                  </div>

                  {item.isUnread && (
                    <div className={styles.unreadDot} />
                  )}
                </div>
              ))}

            </div>
          </section>
        )}
        
      </div>
    </div>
  );
}
