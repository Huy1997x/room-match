import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { 
  ArrowRight, 
  ShieldCheck, 
  Bell, 
  Building, 
  Building2, 
  Home as HomeIcon, 
  SlidersHorizontal, 
  ChevronDown, 
  PawPrint, 
  Snowflake, 
  Car, 
  Tv, 
  Wifi, 
  Clock, 
  Users, 
  MapPin, 
  Maximize, 
  Bath 
} from 'lucide-react';
import { RootState } from '../store';
import { updateProfile } from '../store/authSlice';
import { 
  setBudget, 
  setMinBudget,
  setMaxBudget,
  setLocationQuery, 
  setNotes, 
  toggleAmenity, 
  setRentalMode,
  setRegion 
} from '../store/filterSlice';
import { completeQuestionnaire, showToast } from '../store/uiSlice';
import styles from './QuestionnaireView.module.scss';

export default function QuestionnaireView() {
  const dispatch = useDispatch();
  const user = useSelector((state: RootState) => state.auth.user);
  const filters = useSelector((state: RootState) => state.filters);

  const [localName, setLocalName] = useState(user.name);
  const [localMinBudget, setLocalMinBudget] = useState(filters.minBudget || 3000000);
  const [localMaxBudget, setLocalMaxBudget] = useState(filters.maxBudget || 7000000);
  const [localCity, setLocalCity] = useState(filters.city || 'TP. Hồ Chí Minh');
  const [localDistrict, setLocalDistrict] = useState(filters.district || 'Quận 1');
  const [localWard, setLocalWard] = useState(filters.ward || 'Phường Bến Nghé');
  const [localStreet, setLocalStreet] = useState(filters.street || '');
  const [localNotes, setLocalNotes] = useState(filters.notes || '');
  const [isCustomAvatar, setIsCustomAvatar] = useState(false);

  // Dropdown lists to make the selector lively and functional
  const [openDropdown, setOpenDropdown] = useState<'city' | 'district' | 'ward' | null>(null);

  const cities = ['TP. Hồ Chí Minh', 'Hà Nội', 'Đà Nẵng'];
  const districts = ['Quận 1', 'Quận 3', 'Quận 7', 'Bình Thạnh'];
  const wardsByDistrict: Record<string, string[]> = {
    'Quận 1': ['Phường Bến Nghé', 'Phường Đa Kao', 'Phường Bến Thành'],
    'Quận 3': ['Phường Võ Thị Sáu', 'Phường 5', 'Phường 10'],
    'Quận 7': ['Phường Tân Phong', 'Phường Tân Quy', 'Phường Phú Mỹ'],
    'Bình Thạnh': ['Phường 15', 'Phường 25', 'Phường Trường Thọ']
  };

  const getWards = () => wardsByDistrict[localDistrict] || ['Phường Bến Nghé', 'Phường Đa Kao'];

  // Map amenities list from ExploreView, showing premium items with icons
  const amenitiesList = [
    { id: 'pet', label: 'Thú cưng', reduxKey: 'Cho nuôi thú cưng', icon: <PawPrint size={18} /> },
    { id: 'ac', label: 'Máy lạnh', reduxKey: 'Cần máy lạnh', icon: <Snowflake size={18} /> },
    { id: 'parking', label: 'Chỗ đậu xe', reduxKey: 'Có chỗ đậu xe', icon: <Car size={18} /> },
    { id: 'washing', label: 'Máy giặt', reduxKey: 'Có máy giặt', icon: <Tv size={18} /> },
    { id: 'wifi', label: 'Wifi', reduxKey: 'Wifi', icon: <Wifi size={18} /> },
    { id: 'freedom', label: 'Giờ tự do', reduxKey: 'Giờ giấc tự do', icon: <Clock size={18} /> },
    { id: 'center', label: 'Gần trung tâm', reduxKey: 'Gần trung tâm', icon: <MapPin size={18} /> },
    { id: 'balcony', label: 'Ban công', reduxKey: 'Ban công', icon: <Maximize size={18} /> },
    { id: 'bathroom', label: 'NVS riêng', reduxKey: 'Nhà vệ sinh riêng', icon: <Bath size={18} /> },
  ];

  const budgetQuickOptions = [
    { label: '< 3tr', minVal: 1000000, maxVal: 3000000 },
    { label: '3-5tr', minVal: 3000000, maxVal: 5000000 },
    { label: '5-7tr', minVal: 5000000, maxVal: 7000000 },
    { label: '7-10tr', minVal: 7000000, maxVal: 10000000 },
    { label: 'Tất cả', minVal: 1000000, maxVal: 20000000 },
  ];

  const formatBudgetLabel = (val: number) => {
    if (val === 20000000) return 'Tất cả';
    return `${val / 1000000}tr`;
  };

  const handleSaveAndGo = (e: React.FormEvent) => {
    e.preventDefault();

    if (!localName.trim()) {
      dispatch(showToast({ message: 'Vui lòng nhập họ và tên của bạn', type: 'error' }));
      return;
    }

    const formattedLocation = `${localStreet ? localStreet + ', ' : ''}${localWard}, ${localDistrict}, ${localCity}`;

    // Save final inputs to stores
    dispatch(updateProfile({
      name: localName,
      locationPref: formattedLocation,
      bio: localNotes
    }));
    dispatch(setRegion({
      city: localCity,
      district: localDistrict,
      ward: localWard,
      street: localStreet
    }));
    dispatch(setLocationQuery(formattedLocation));
    dispatch(setMinBudget(localMinBudget));
    dispatch(setMaxBudget(localMaxBudget));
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
      setIsCustomAvatar(false);
      dispatch(showToast({ message: 'Thiết lập ảnh đại diện mặc định', type: 'info' }));
    } else {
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

        {/* Avatar Section */}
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

        {/* Field: Advanced Budget (Dual Slider) */}
        <div className={styles.sectionBlock}>
          <div className={styles.sectionHeaderRow}>
            <h5 className={styles.sectionLabel}>NGÂN SÁCH DỰ KIẾN (VND/tháng)</h5>
            <span className={styles.budgetValueBadge}>
              {formatBudgetLabel(localMinBudget)} - {formatBudgetLabel(localMaxBudget)}
            </span>
          </div>

          {/* Quick budget options */}
          <div className={styles.quickBudgetRow}>
            {budgetQuickOptions.map((opt, i) => {
              const isSelected = localMinBudget === opt.minVal && localMaxBudget === opt.maxVal;
              return (
                <button 
                  key={i}
                  onClick={() => {
                    setLocalMinBudget(opt.minVal);
                    setLocalMaxBudget(opt.maxVal);
                  }}
                  className={`${styles.quickBudgetBtn} ${isSelected ? styles.selected : ''}`}
                  type="button"
                  id={`budget-quick-btn-${i}`}
                >
                  {opt.label}
                </button>
              );
            })}
          </div>

          {/* Slider track component (Dual thumb on single track) */}
          <div className={styles.sliderGroup}>
            <div className={styles.dualSliderContainer}>
              <div 
                className={styles.sliderTrack} 
                style={{
                  background: `linear-gradient(to right, rgba(15, 23, 42, 0.08) ${((localMinBudget - 1000000) / 19000000) * 100}%, #0257cd ${((localMinBudget - 1000000) / 19000000) * 100}%, #0257cd ${((localMaxBudget - 1000000) / 19000000) * 100}%, rgba(15, 23, 42, 0.08) ${((localMaxBudget - 1000000) / 19000000) * 100}%)`
                }}
              />
              <input 
                type="range"
                min="1000000"
                max="20000000"
                step="100000"
                value={localMinBudget}
                onChange={(e) => {
                  const val = Math.min(Number(e.target.value), localMaxBudget - 500000);
                  setLocalMinBudget(val);
                }}
                className={styles.sliderInput}
                id="budget-min-range-slider-bar"
              />
              <input 
                type="range"
                min="1000000"
                max="20000000"
                step="100000"
                value={localMaxBudget}
                onChange={(e) => {
                  const val = Math.max(Number(e.target.value), localMinBudget + 500000);
                  setLocalMaxBudget(val);
                }}
                className={styles.sliderInput}
                id="budget-max-range-slider-bar"
              />
            </div>
            
            <div className={styles.sliderCaptions}>
              <span>Min: 1tr VNĐ</span>
              <span>Max: 20tr VNĐ</span>
            </div>
          </div>
        </div>

        {/* Field: Advanced Location Preferences */}
        <div className={styles.sectionBlock}>
          <h5 className={styles.sectionLabel}>Khu vực mong muốn</h5>
          
          {/* Tỉnh / Thành phố */}
          <div className={styles.inputGroup}>
            <span className={styles.inputLabel}>Tỉnh / Thành phố</span>
            <div 
              className={styles.dropdownSelector} 
              onClick={() => setOpenDropdown(openDropdown === 'city' ? null : 'city')}
              id="city-dropdown-trigger"
            >
              <div className={`${styles.iconPreWrapper} ${styles.iconCity}`}>
                <Building size={16} />
              </div>
              <span className={styles.selectedValueText}>{localCity}</span>
              <ChevronDown size={16} className={styles.arrowChevronIcon} />
            </div>

            {openDropdown === 'city' && (
              <div className={styles.dropdownMenu}>
                {cities.map((c, i) => (
                  <div 
                    key={i} 
                    className={`${styles.dropdownItem} ${localCity === c ? styles.selectedItem : ''}`}
                    onClick={() => {
                      setLocalCity(c);
                      setOpenDropdown(null);
                    }}
                  >
                    {c}
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Quận / Huyện */}
          <div className={styles.inputGroup}>
            <span className={styles.inputLabel}>Quận / Huyện</span>
            <div 
              className={styles.dropdownSelector} 
              onClick={() => setOpenDropdown(openDropdown === 'district' ? null : 'district')}
              id="district-dropdown-trigger"
            >
              <div className={`${styles.iconPreWrapper} ${styles.iconDistrict}`}>
                <Building2 size={16} />
              </div>
              <span className={styles.selectedValueText}>{localDistrict}</span>
              <ChevronDown size={16} className={styles.arrowChevronIcon} />
            </div>

            {openDropdown === 'district' && (
              <div className={styles.dropdownMenu}>
                {districts.map((d, i) => (
                  <div 
                    key={i} 
                    className={`${styles.dropdownItem} ${localDistrict === d ? styles.selectedItem : ''}`}
                    onClick={() => {
                      setLocalDistrict(d);
                      // Auto snap to first ward in next district
                      const nextWards = wardsByDistrict[d] || [];
                      if (nextWards.length > 0) setLocalWard(nextWards[0]);
                      setOpenDropdown(null);
                    }}
                  >
                    {d}
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Phường / Xã */}
          <div className={styles.inputGroup}>
            <span className={styles.inputLabel}>Phường / Xã</span>
            <div 
              className={styles.dropdownSelector} 
              onClick={() => setOpenDropdown(openDropdown === 'ward' ? null : 'ward')}
              id="ward-dropdown-trigger"
            >
              <div className={`${styles.iconPreWrapper} ${styles.iconWard}`}>
                <HomeIcon size={16} />
              </div>
              <span className={styles.selectedValueText}>{localWard}</span>
              <ChevronDown size={16} className={styles.arrowChevronIcon} />
            </div>

            {openDropdown === 'ward' && (
              <div className={styles.dropdownMenu}>
                {getWards().map((w, i) => (
                  <div 
                    key={i} 
                    className={`${styles.dropdownItem} ${localWard === w ? styles.selectedItem : ''}`}
                    onClick={() => {
                      setLocalWard(w);
                      setOpenDropdown(null);
                    }}
                  >
                    {w}
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Đường / Phố */}
          <div className={styles.inputGroup}>
            <span className={styles.inputLabel}>Đường / Phố</span>
            <div className={styles.textInputContainer}>
              <div className={`${styles.iconPreWrapper} ${styles.iconStreet}`}>
                <SlidersHorizontal size={14} />
              </div>
              <input 
                type="text" 
                value={localStreet}
                onChange={(e) => setLocalStreet(e.target.value)}
                placeholder="Nhập tên đường..."
                className={styles.streetInput}
                id="street-input-field"
              />
            </div>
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

        {/* Section: Tiêu chí tìm phòng Amenities Grid with Icons */}
        <div className={styles.chipsFormBlock}>
          <h3 className={styles.chipsTitle}>Tiêu chí tìm phòng</h3>
          
          <div className={styles.amenitiesGrid}>
            {amenitiesList.map((item, i) => {
              const isSelected = filters.selectedAmenities.includes(item.reduxKey);
              return (
                <div 
                  key={i}
                  className={`${styles.amenityCard} ${isSelected ? styles.activeAmenity : ''}`}
                  onClick={() => dispatch(toggleAmenity(item.reduxKey))}
                  id={`amenity-grid-card-${item.id}`}
                >
                  <span className={styles.amenityIcon}>{item.icon}</span>
                  <span className={styles.amenityNameText}>{item.label}</span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Section: Hình thức thuê */}
        <div className={styles.rentalStyles}>
          <h3 className={styles.heading}>Hình thức thuê</h3>
          
          <div className={styles.options}>
            
            {/* Card Option 1 */}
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

            {/* Card Option 2 */}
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

        {/* Submit Button */}
        <button type="submit" className={styles.btnSubmit} id="questionnaire-submit-button">
          <span>Tìm phòng ngay</span>
          <ArrowRight size={18} />
        </button>

      </form>
    </div>
  );
}
