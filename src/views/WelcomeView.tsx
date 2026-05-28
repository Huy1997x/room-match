import { Mail, ShieldAlert, Chrome, Facebook } from 'lucide-react';
import { useDispatch } from 'react-redux';
import { loginUser, skipOnboarding } from '../store/uiSlice';
import styles from './WelcomeView.module.scss';

export default function WelcomeView() {
  const dispatch = useDispatch();

  const handleLogin = () => {
    dispatch(loginUser());
  };

  return (
    <div className={styles.welcomeContainer} id="welcome-view-container">
      {/* Visual Header */}
      <div className={styles.heroImage}>
        <img 
          src="https://images.unsplash.com/photo-1540518614846-7eded433c457?auto=format&fit=crop&w=800&q=80" 
          alt="RoomMatch Premium Interior" 
          id="welcome-hero-img"
        />
      </div>

      {/* Greeting texts */}
      <div className={styles.texts}>
        <h2>Chào mừng đến với RoomMatch</h2>
        <p>Tìm kiếm phòng trọ, căn hộ mơ ước và đối tác chung phòng hoàn hảo của bạn ngay hôm nay</p>
      </div>

      {/* Auth choices (Mock responses) */}
      <div className={styles.authPanel}>
        <div className={styles.socials}>
          <button className={styles.socialBtn} onClick={handleLogin} id="social-btn-google">
            <Chrome size={18} className={styles.googleColor} />
            <span>Google</span>
          </button>
          <button className={styles.socialBtn} onClick={handleLogin} id="social-btn-facebook">
            <Facebook size={18} className={styles.fbColor} />
            <span>Facebook</span>
          </button>
        </div>

        <div className={styles.divider}>HOẶC</div>

        <button className={styles.emailBtn} onClick={handleLogin} id="email-login-button">
          <Mail size={18} />
          <span>Đăng nhập bằng Email/Sổ điện thoại</span>
        </button>
      </div>

      {/* Footer & verification assurances */}
      <div className={styles.footerSec}>
        <div className={styles.securityNotice}>
          <ShieldAlert size={15} className={styles.shieldIcon} />
          <span>Danh tính được xác thực bảo mật</span>
        </div>

        <div className={styles.signUpPrompt}>
          Chưa có tài khoản?{' '}
          <span className={styles.linkText} onClick={handleLogin} id="to-signup-trigger">
            Đăng ký ngay
          </span>
        </div>

        <div 
          className={styles.bypassLink} 
          onClick={() => dispatch(skipOnboarding())}
          id="guest-onboarding-bypass"
        >
          Khám phá ở chế độ Khách (Bỏ qua)
        </div>
      </div>
    </div>
  );
}
