import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { ArrowRight, ShieldCheck, Bell, Building2, Users } from 'lucide-react';
import { RootState } from '../store';
import { updateProfile } from '../store/authSlice';
import { 
  setBudget, 
  setLocationQuery, 
  setNotes, 
  toggleAmenity, 
  setRentalMode 
} from '../store/filterSlice';
import { completeQuestionnaire, showToast } from '../store/uiSlice';
import styles from './QuestionnaireView.module.scss';

export default function QuestionnaireView() {
  const dispatch = useDispatch();
  const user = useSelector((state: RootState) => state.auth.user);
  const filters = useSelector((state: RootState) => state.filters);

  const [localName, setLocalName] = useState(user.name);
  const [localBudgetStr, setLocalBudgetStr] = useState(
    filters.budget ? filters.budget.toLocaleString('vi-VN') : ''
  );
  const [localLocation, setLocalLocation] = useState(filters.locationQuery || 'Quận 1, Quận 7...');
  const [localNotes, setLocalNotes] = useState(filters.notes || '');
  const [isCustomAvatar, setIsCustomAvatar] = useState(false);

  // Hardcode the checklist chips from mockup screenshot
  const availableChips = [
    'Cần máy lạnh',
    'Có chỗ đậu xe',
    'Cho nuôi thú cưng',
    'Gần trung tâm',
    'Giờ giấc tự do',
    'Có máy giặt',
    'Ban công',
    'Nhà vệ sinh riêng'
  ];

  const handleBudgetChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    // Keep only numbers
    const cleanNum = parseInt(e.target.value.replace(/\D/g, '')) || 0;
    setLocalBudgetStr(cleanNum > 0 ? cleanNum.toLocaleString('vi-VN') : '');
    dispatch(setBudget(cleanNum));
  };

  const handleSaveAndGo = (e: React.FormEvent) => {
    e.preventDefault();

    if (!localName.trim()) {
      dispatch(showToast({ message: 'Vui lòng nhập họ và tên của bạn', type: 'error' }));
      return;
    }

    // Save final inputs to stores
    dispatch(updateProfile({
      name: localName,
      locationPref: localLocation,
      bio: localNotes
    }));
    dispatch(setLocationQuery(localLocation));
    dispatch(setNotes(localNotes));

    dispatch(showToast({ 
      message: `Chào mừng ${localName}! Đang tìm phòng lý tưởng cho bạn.`, 
      type: 'success' 
    }));

    // Go to main app swiper
    dispatch(completeQuestionnaire());
  };

  const triggerAvatarMock = () => {
    if (isCustomAvatar) {
      // Toggle back to golden studio light gradient effect shown in mockup
      setIsCustomAvatar(false);
      dispatch(showToast({ message: 'Thiết lập ảnh đại diện mặc định', type: 'info' }));
    } else {
      // Toggle to a handsome portrait
      setIsCustomAvatar(true);
      dispatch(updateProfile({
        avatar: 'https://images.unsplash.com/photo-1607746882042-944635dfe10e?auto=format&fit=crop&w=150&h=150&q=80'
      }));
      dispatch(showToast({ message: 'Tải ảnh đại diện thành công!', type: 'success' }));
    }
  };

  return (
    <div className={styles.screenWrapper} id="questionnaire-scrollable-container">
      
      {/* Clean Top Navigation Bar */}
      <div className={styles.navigationHeader}>
        <span className={styles.navTitle}>Tiêu chí tìm phòng</span>
      </div>

      {/* Blue active step indicator bar */}
      <div className={styles.activeStepProgressBar}>
        <div className={styles.progressFillIndicator} />
      </div>

      <form className={styles.container} onSubmit={handleSaveAndGo} id="criteria-form">
        
        {/* Short description instruction */}
        <div className={styles.headerSection}>
          <p className={styles.subtextInstruction}>
            Hãy cho chúng tôi biết yêu cầu của bạn để tìm được căn phòng ưng ý nhất.
          </p>
        </div>

        {/* 2. Custom Gold / Warm lighting Profile Avatar preview sphere from mockup */}
        <div className={styles.avatarSection}>
          <div 
            className={`${styles.avatarWrapper} ${!isCustomAvatar ? styles.goldLightingGradient : ''}`}
            onClick={triggerAvatarMock}
            id="btn-upload-questionnaire-img"
          >
            {isCustomAvatar && (
              <img 
                src={user.avatar} 
                alt="User Avatar Preview" 
                className={styles.loadedUserPhoto}
              />
            )}
          </div>
          <button 
            type="button" 
            className={styles.uploadLabelBtn} 
            onClick={triggerAvatarMock} 
            id="trigger-avatar-upload"
          >
            Tải ảnh đại diện
          </button>
        </div>

        {/* Field: Full Name */}
        <div className={styles.formGroup}>
          <label className={styles.fieldLabel} htmlFor="field-fullname">Họ và tên</label>
          <div className={styles.inputWrapper}>
            <input 
              type="text" 
              id="field-fullname" 
              placeholder="Nguyễn Văn A"
              required
              value={localName}
              onChange={(e) => setLocalName(e.target.value)}
              className={styles.formInputField}
            />
          </div>
        </div>

        {/* Field: Budget (VND/tháng) */}
        <div className={styles.formGroup}>
          <label className={styles.fieldLabel} htmlFor="field-budget">Ngân sách dự kiến (VND/tháng)</label>
          <div className={styles.inputWrapper}>
            <input 
              type="text" 
              id="field-budget" 
              placeholder="Ví dụ: 5.000.000"
              required
              value={localBudgetStr}
              onChange={handleBudgetChange}
              className={styles.formInputField}
            />
            <span className={styles.unitSuffix}>VND</span>
          </div>
        </div>

        {/* Field: Location preferences */}
        <div className={styles.formGroup}>
          <label className={styles.fieldLabel} htmlFor="field-locations">Khu vực mong muốn</label>
          <div className={styles.inputWrapper}>
            <input 
              type="text" 
              id="field-locations" 
              placeholder="Quận 1, Quận 7..."
              required
              value={localLocation === 'Quận 1, Quận 7...' ? '' : localLocation}
              onChange={(e) => setLocalLocation(e.target.value || 'Quận 1, Quận 7...')}
              className={styles.formInputField}
            />
          </div>
        </div>

        {/* Field: Description notes */}
        <div className={styles.formGroup}>
          <label className={styles.fieldLabel} htmlFor="field-notes">Mô tả thêm</label>
          <div className={styles.inputWrapper}>
            <textarea 
              id="field-notes" 
              placeholder="Bạn mong muốn phòng như thế nào? (ví dụ: tầng cao, có ban công, gần trạm xe bus...)"
              value={localNotes}
              onChange={(e) => setLocalNotes(e.target.value)}
              className={styles.formTextareaField}
              rows={4}
            />
          </div>
        </div>

        {/* Section: Tiêu chí tìm phòng Checklist Chips */}
        <div className={styles.chipsFormBlock}>
          <h3 className={styles.chipsTitle}>Tiêu chí tìm phòng</h3>
          <div className={styles.chipsGrid}>
            {availableChips.map((chip, i) => {
              const isActive = filters.selectedAmenities.includes(chip);
              return (
                <div 
                  key={i} 
                  className={`${styles.chip} ${isActive ? styles.active : ''}`}
                  onClick={() => dispatch(toggleAmenity(chip))}
                  id={`chip-selection-item-${i}`}
                >
                  <span>{chip}</span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Section: Hình thức thuê (Rental Mode cards mapping mockup) */}
        <div className={styles.rentalStyles}>
          <h3 className={styles.heading}>Hình thức thuê</h3>
          
          <div className={styles.options}>
            
            {/* Class Card Option 1 */}
            <div 
              className={`${styles.styleCard} ${filters.rentalMode === 'private_room' ? styles.selected : ''}`}
              onClick={() => dispatch(setRentalMode('private_room'))}
              id="rental-style-private"
            >
              <div className={styles.iconCircle}>
                <Building2 size={22} />
              </div>
              <div className={styles.cardTexts}>
                <h4>Thuê nguyên căn/Phòng riêng</h4>
                <p>Bạn muốn không gian hoàn toàn riêng tư</p>
              </div>
            </div>

            {/* Class Card Option 2 */}
            <div 
              className={`${styles.styleCard} ${filters.rentalMode === 'roommate' ? styles.selected : ''}`}
              onClick={() => dispatch(setRentalMode('roommate'))}
              id="rental-style-roommate"
            >
              <div className={styles.iconCircle}>
                <Users size={22} className={styles.usersIconColor} />
              </div>
              <div className={styles.cardTexts}>
                <h4>Tìm người ở ghép</h4>
                <p>Chia sẻ phòng để tiết kiệm chi phí</p>
              </div>
            </div>

          </div>
        </div>

        {/* Grey Info Banner */}
        <div className={styles.promoBanner}>
          <h5>Đề xuất chính xác hơn</h5>
          <p>Việc cung cấp đầy đủ tiêu chí giúp chúng tôi lọc ra những căn phòng phù hợp nhất với ngân sách và nhu cầu của bạn.</p>
        </div>

        {/* Thick Blue CTA bottom Button matching design */}
        <button type="submit" className={styles.btnSubmit} id="questionnaire-submit-button">
          <span>Tìm phòng ngay</span>
          <ArrowRight size={18} />
        </button>

      </form>
    </div>
  );
}
