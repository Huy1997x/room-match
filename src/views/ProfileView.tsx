import { useDispatch, useSelector } from 'react-redux';
import { 
  Pencil, 
  Heart, 
  LogOut, 
  ChevronRight,
  ShieldCheck
} from 'lucide-react';
import { RootState } from '../store';
import { setSubView, setActiveTab, showToast, logOutUser } from '../store/uiSlice';
import styles from './ProfileView.module.scss';

export default function ProfileView() {
  const dispatch = useDispatch();
  const user = useSelector((state: RootState) => state.auth.user);

  const handleEditProfile = () => {
    dispatch(setSubView('edit_profile'));
  };

  const handleShowSaved = () => {
    // Navigate straight to matches tab and show helpful toast
    dispatch(setActiveTab('matches'));
    dispatch(showToast({ 
      message: 'Đang hiển thị danh sách các phòng trọ của bạn!', 
      type: 'success' 
    }));
  };

  const handleLogout = () => {
    dispatch(logOutUser());
    dispatch(showToast({ message: 'Đăng xuất tài khoản thành công', type: 'info' }));
  };

  return (
    <div className={styles.container} id="profile-view-redesign">
      
      {/* Top User Profile Card */}
      <div className={styles.profileCard}>
        <div className={styles.avatarContainer}>
          <img 
            src={user.avatar} 
            alt="Current User Portrait" 
            className={styles.userAvatar}
            id="user-profile-avatar"
          />
        </div>
        
        <h3 className={styles.userName}>{user.name}</h3>
        
        <div className={styles.verifiedBadgeContainer}>
          <div className={styles.verifiedBadge}>
            <ShieldCheck size={16} className={styles.shieldIcon} />
            <span>Danh tính đã xác minh</span>
          </div>
        </div>

        <p className={styles.userBio}>
          {user.bio}
        </p>
      </div>

      {/* Account Settings Option Group Card */}
      <div className={styles.settingsCard}>
        <div className={styles.settingsHeader}>
          <h4>Cài đặt tài khoản</h4>
        </div>
        
        <div className={styles.optionsList}>
          
          <button 
            className={styles.optionRow} 
            onClick={handleEditProfile} 
            id="profile-opt-edit-redesign"
          >
            <div className={styles.leftGroup}>
              <Pencil size={18} className={styles.itemIcon} />
              <span>Chỉnh sửa thông tin cá nhân</span>
            </div>
            <ChevronRight size={16} className={styles.arrowChevron} />
          </button>

          <button 
            className={styles.optionRow} 
            onClick={handleShowSaved} 
            id="profile-opt-saved-redesign"
          >
            <div className={styles.leftGroup}>
              <Heart size={18} className={styles.itemIcon} />
              <span>Phòng đã lưu</span>
            </div>
            <ChevronRight size={16} className={styles.arrowChevron} />
          </button>

          <button 
            className={`${styles.optionRow} ${styles.logoutRow}`} 
            onClick={handleLogout} 
            id="profile-opt-logout-redesign"
          >
            <div className={styles.leftGroup}>
              <LogOut size={18} className={styles.itemIconRed} />
              <span className={styles.logoutText}>Đăng xuất</span>
            </div>
          </button>

        </div>
      </div>

    </div>
  );
}
