import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import {
  Building,
  Building2,
  Home as HomeIcon,
  SlidersHorizontal,
  ChevronDown,
  ShieldCheck,
  PawPrint,
  Snowflake,
  Car,
  Tv,
  Wifi,
  Clock,
  ArrowLeft,
  RotateCcw,
  ArrowRight
} from 'lucide-react';
import { RootState } from '../store';
import {
  setBudget,
  setMinBudget,
  setMaxBudget,
  toggleAmenity,
  setRentalMode,
  setRegion,
  resetFilters
} from '../store/filterSlice';
import { setActiveTab, showToast } from '../store/uiSlice';
import styles from './ExploreView.module.scss';

export default function ExploreView() {
  const dispatch = useDispatch();
  const filters = useSelector((state: RootState) => state.filters);

  // Local state buffers for interactive control
  const [localCity, setLocalCity] = useState(filters.city || 'TP. Hồ Chí Minh');
  const [localDistrict, setLocalDistrict] = useState(filters.district || 'Quận 1');
  const [localWard, setLocalWard] = useState(filters.ward || 'Phường Bến Nghé');
  const [localStreet, setLocalStreet] = useState(filters.street || '');
  const [localMinBudget, setLocalMinBudget] = useState(filters.minBudget || 3000000);
  const [localMaxBudget, setLocalMaxBudget] = useState(filters.maxBudget || 7000000);
  const [localRentalMode, setLocalRentalMode] = useState<"private_room" | "roommate" | null>(filters.rentalMode || "private_room");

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

  // Map amenities name shown in mockup to the ones used in filterSlice redux
  const amenitiesList = [
    { id: 'pet', label: 'Thú cưng', reduxKey: 'Cho nuôi thú cưng', icon: <PawPrint size={18} /> },
    { id: 'ac', label: 'Máy lạnh', reduxKey: 'Cần máy lạnh', icon: <Snowflake size={18} /> },
    { id: 'parking', label: 'Chỗ đậu xe', reduxKey: 'Có chỗ đậu xe', icon: <Car size={18} /> },
    { id: 'washing', label: 'Máy giặt', reduxKey: 'Có máy giặt', icon: <Tv size={18} /> },
    { id: 'wifi', label: 'Wifi', reduxKey: 'Wifi', icon: <Wifi size={18} /> },
    { id: 'freedom', label: 'Giờ tự do', reduxKey: 'Giờ giấc tự do', icon: <Clock size={18} /> },
  ];

  const handleApply = () => {
    // Save updated values to Redux store
    dispatch(setRegion({
      city: localCity,
      district: localDistrict,
      ward: localWard,
      street: localStreet
    }));
    dispatch(setMinBudget(localMinBudget));
    dispatch(setMaxBudget(localMaxBudget));
    dispatch(setRentalMode(localRentalMode));

    // Change tab back to home (Swiping Feed)
    dispatch(setActiveTab('home'));
    dispatch(showToast({ message: 'Đã áp dụng bộ lọc nâng cao thành công!', type: 'success' }));
  };

  const handleReset = () => {
    setLocalCity('TP. Hồ Chí Minh');
    setLocalDistrict('Quận 1');
    setLocalWard('Phường Bến Nghé');
    setLocalStreet('');
    setLocalMinBudget(3000000);
    setLocalMaxBudget(7000000);
    setLocalRentalMode('private_room');
    dispatch(resetFilters());
    dispatch(showToast({ message: 'Đã thiết lập lại bộ lọc mặc định', type: 'info' }));
  };

  const formatBudgetLabel = (val: number) => {
    if (val === 20000000) return 'Tất cả';
    return `${val / 1000000}tr`;
  };

  const budgetQuickOptions = [
    { label: '< 3tr', minVal: 1000000, maxVal: 3000000 },
    { label: '3-5tr', minVal: 3000000, maxVal: 5000000 },
    { label: '5-7tr', minVal: 5000000, maxVal: 7000000 },
    { label: '7-10tr', minVal: 7000000, maxVal: 10000000 },
    { label: 'Tất cả', minVal: 1000000, maxVal: 20000000 },
  ];

  return (
    <div className={styles.container} id="explore-filters-screen">

      {/* Navigation / Header */}
      <div className={styles.navigationHeader}>
        <button
          className={styles.backBtn}
          onClick={() => dispatch(setActiveTab('home'))}
          title="Về Trang chủ"
          id="back-filters-btn"
        >
          <ArrowLeft size={20} />
        </button>
        <span className={styles.navTitle}>Bộ lọc tìm kiếm</span>
        <button
          className={styles.resetTextLink}
          onClick={handleReset}
          title="Làm mới bộ lọc"
          id="reset-filters-link"
        >
          <RotateCcw size={18} />
        </button>
      </div>

      {/* Description intro */}
      <p className={styles.subTextDescription}>
        Tùy chỉnh các tiêu chí để tìm thấy phòng trọ lý tưởng nhất.
      </p>

      {/* Scrollable Container Form */}
      <div className={styles.scrollableContent}>

        {/* VỊ TRÍ (LOCATION) */}
        <div className={styles.sectionBlock}>
          <h5 className={styles.sectionLabel}>VỊ TRÍ</h5>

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

        {/* NGÂN SÁCH (BUDGET) */}
        <div className={styles.sectionBlock}>
          <div className={styles.sectionHeaderRow}>
            <h5 className={styles.sectionLabel}>NGÂN SÁCH</h5>
            <span className={styles.budgetValueBadge}>
              {formatBudgetLabel(localMinBudget)} - {formatBudgetLabel(localMaxBudget)}
            </span>
          </div>

          {/* Fast budget quick options row */}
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

        {/* TIỆN ÍCH (AMENITIES) */}
        <div className={styles.sectionBlock}>
          <h5 className={styles.sectionLabel}>TIỆN ÍCH</h5>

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

        {/* HÌNH THỨC THUÊ (RENTAL STYLE) */}
        <div className={styles.sectionBlock}>
          <h5 className={styles.sectionLabel}>HÌNH THỨC THUÊ</h5>

          <div className={styles.segmentedControl}>
            <button
              className={`${styles.segmentBtn} ${localRentalMode === 'private_room' ? styles.activeSegment : ''}`}
              onClick={() => setLocalRentalMode('private_room')}
              type="button"
              id="segment-private-room-btn"
            >
              Phòng riêng
            </button>
            <button
              className={`${styles.segmentBtn} ${localRentalMode === 'roommate' ? styles.activeSegment : ''}`}
              onClick={() => setLocalRentalMode('roommate')}
              type="button"
              id="segment-roommate-btn"
            >
              Ở ghép
            </button>
          </div>
        </div>

        {/* Verified safety checklist banner */}
        <div className={styles.verifiedProtectionCard}>
          <ShieldCheck className={styles.verifiedShieldIcon} />
          <div className={styles.verifiedInfo}>
            <h6>Khu vực đã xác thực</h6>
            <p>Chúng tôi chỉ đề xuất những phòng đã được kiểm duyệt để đảm bảo an toàn tối đa cho bạn.</p>
          </div>
        </div>

        {/* Non-sticky submit button at the bottom of the scrollable area */}
        <button
          className={styles.applyFiltersBtn}
          onClick={handleApply}
          id="apply-filter-cta-btn"
        >
          <span>Tìm phòng ngay</span>
          <ArrowRight size={18} />
        </button>

      </div>

    </div>
  );
}
