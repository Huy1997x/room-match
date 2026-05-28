import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { ArrowLeft, Camera, ShieldCheck, Plus, X } from 'lucide-react';
import { RootState } from '../store';
import { updateProfile } from '../store/authSlice';
import { setSubView, showToast } from '../store/uiSlice';
import styles from './EditProfileView.module.scss';

export default function EditProfileView() {
  const dispatch = useDispatch();
  const user = useSelector((state: RootState) => state.auth.user);

  // Form states with initial user values
  const [name, setName] = useState(user.name);
  const [phone, setPhone] = useState(user.phone || '090 123 4567');
  const [email, setEmail] = useState(user.email || 'nguyenvana@example.com');
  const [bio, setBio] = useState(user.bio);
  
  // Tag creation state
  const [tags, setTags] = useState<string[]>(user.tags || ['Sạch sẽ', 'Dậy sớm', 'Yêu thú cưng']);
  const [isAddingTag, setIsAddingTag] = useState(false);
  const [newTagVal, setNewTagVal] = useState('');

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();

    if (!name.trim()) {
      dispatch(showToast({ message: 'Vui lòng nhập họ và tên', type: 'error' }));
      return;
    }

    if (!email.trim() || !email.includes('@')) {
      dispatch(showToast({ message: 'Vui lòng nhập Email hợp lệ', type: 'error' }));
      return;
    }

    // Update global Redux state
    dispatch(updateProfile({
      name,
      phone,
      email,
      bio,
      tags
    }));

    dispatch(showToast({ message: 'Lưu thay đổi hồ sơ thành công!', type: 'success' }));
    dispatch(setSubView('main'));
  };

  const handleMockAvatarChange = () => {
    // Elegant Vietnamese male mock photo replacement 
    const nextMock = 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&w=150&h=150&q=80';
    dispatch(updateProfile({ avatar: nextMock }));
    dispatch(showToast({ message: 'Đã cập nhật ảnh đại diện mới!', type: 'success' }));
  };

  const handleAddTag = () => {
    const trimmed = newTagVal.trim();
    if (trimmed) {
      if (tags.includes(trimmed)) {
        dispatch(showToast({ message: 'Thẻ này đã tồn tại', type: 'info' }));
      } else {
        setTags([...tags, trimmed]);
      }
    }
    setIsAddingTag(false);
    setNewTagVal('');
  };

  const handleRemoveTag = (tagToRemove: string) => {
    setTags(tags.filter(t => t !== tagToRemove));
    dispatch(showToast({ message: `Đã xóa thẻ "${tagToRemove}"`, type: 'info' }));
  };

  return (
    <div className={styles.container} id="edit-profile-view-redesign">
      
      {/* Design System Clean Top Navigation Bar */}
      <div className={styles.navigationHeader}>
        <button 
          className={styles.backBtn} 
          onClick={() => dispatch(setSubView('main'))} 
          title="Quay lại"
          type="button"
          id="btn-back-edit-profile-header"
        >
          <ArrowLeft size={20} />
        </button>
        <span className={styles.navTitle}>Chỉnh sửa thông tin</span>
        <div style={{ width: 36 }} /> {/* Visual spacer */}
      </div>

      <form onSubmit={handleSave} className={styles.formContainer}>
        
        {/* Dynamic Interactive Avatar Area */}
        <div className={styles.avatarSection}>
          <div className={styles.avatarWrapper} onClick={handleMockAvatarChange} id="btn-edit-profile-avatar-trigger">
            <img 
              src={user.avatar} 
              alt="User Portrait" 
              className={styles.userPhoto}
            />
            <div className={styles.cameraIconBadge}>
              <Camera size={15} />
            </div>
          </div>
          <p className={styles.avatarLabelHint}>Chạm để thay đổi ảnh đại diện</p>
        </div>

        {/* Input fields aligned with mockup */}
        <div className={styles.inputGroup}>
          <label className={styles.fieldLabel}>Họ và tên</label>
          <input 
            type="text" 
            value={name}
            onChange={(e) => setName(e.target.value)}
            className={styles.textInputField}
            placeholder="Nhập họ và tên..."
            required
            id="input-name-redesign"
          />
        </div>

        <div className={styles.inputGroup}>
          <label className={styles.fieldLabel}>Số điện thoại</label>
          <input 
            type="text" 
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            className={styles.textInputField}
            placeholder="Nhập số điện thoại..."
            required
            id="input-phone-redesign"
          />
        </div>

        <div className={styles.inputGroup}>
          <label className={styles.fieldLabel}>Email</label>
          <div className={styles.relativeInputWrapper}>
            <input 
              type="email" 
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className={`${styles.textInputField} ${styles.hasIconRight}`}
              placeholder="Nhập địa chỉ Email..."
              required
              id="input-email-redesign"
            />
            <div className={styles.verifiedInputIcon}>
              <ShieldCheck size={18} className={styles.greenShield} />
            </div>
          </div>
        </div>

        <div className={styles.inputGroup}>
          <label className={styles.fieldLabel}>Giới thiệu bản thân</label>
          <textarea 
            value={bio}
            onChange={(e) => setBio(e.target.value)}
            className={styles.textareaInputField}
            placeholder="Nhập vài câu giới thiệu ngắn..."
            rows={4}
            id="input-bio-redesign"
          />
        </div>

        {/* Dynamic editable tags list representing mockup "Tính cách & Thói quen" */}
        <div className={styles.tagsGroupBlock}>
          <label className={styles.fieldLabel}>Tính cách & Thói quen</label>
          <div className={styles.tagsFlexWrapper}>
            {tags.map((tag, i) => (
              <div key={i} className={styles.tagCapsule} id={`profile-tag-item-${i}`}>
                <span>{tag}</span>
                <span 
                  className={styles.deleteTagIconBtn} 
                  onClick={() => handleRemoveTag(tag)}
                  title="Xóa thẻ"
                >
                  <X size={12} />
                </span>
              </div>
            ))}

            {isAddingTag ? (
              <div className={styles.inlineAddContainer}>
                <input 
                  type="text"
                  value={newTagVal}
                  onChange={(e) => setNewTagVal(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') {
                      e.preventDefault();
                      handleAddTag();
                    } else if (e.key === 'Escape') {
                      setIsAddingTag(false);
                      setNewTagVal('');
                    }
                  }}
                  onBlur={handleAddTag}
                  className={styles.tagInlineInput}
                  autoFocus
                  maxLength={15}
                  placeholder="Thẻ mới..."
                />
              </div>
            ) : (
              <button 
                type="button" 
                className={styles.addTagBtn} 
                onClick={() => setIsAddingTag(true)}
                id="btn-add-profile-tag"
              >
                <Plus size={14} />
                <span>Thêm thẻ</span>
              </button>
            )}
          </div>
        </div>

        {/* Identity verification protection card */}
        <div className={styles.verifiedBlueShieldBanner}>
          <div className={styles.verifiedSquareBadge}>
            <ShieldCheck size={20} className={styles.whiteShield} />
          </div>
          <div className={styles.bannerMeta}>
            <h5>Danh tính đã xác minh</h5>
            <p>Thông tin xác thực giúp bạn nhanh chóng tìm được bạn cùng phòng phù hợp và tin cậy.</p>
          </div>
        </div>

        {/* Large Blue CTA Button */}
        <div className={styles.footerActionWrapper}>
          <button 
            type="submit" 
            className={styles.saveSubmitBtn}
            id="btn-save-interactive-redesign"
          >
            Lưu thay đổi
          </button>
        </div>

      </form>
    </div>
  );
}
