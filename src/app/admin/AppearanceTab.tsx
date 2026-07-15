import React, { useState, useEffect } from 'react';
import { motion, Reorder } from 'framer-motion';
import { Upload, Music, Eye } from 'lucide-react';
import { ConfigData } from '@/components/ConfigProvider';

const DebouncedInput = ({ value, onChange, ...props }: any) => {
  const [localVal, setLocalVal] = useState(value);
  useEffect(() => { setLocalVal(value); }, [value]);
  return <input {...props} value={localVal} onChange={(e) => setLocalVal(e.target.value)} onBlur={() => onChange(localVal)} />;
};

const DebouncedTextarea = ({ value, onChange, ...props }: any) => {
  const [localVal, setLocalVal] = useState(value);
  useEffect(() => { setLocalVal(value); }, [value]);
  return <textarea {...props} value={localVal} onChange={(e) => setLocalVal(e.target.value)} onBlur={() => onChange(localVal)} />;
};

interface Props {
  formData: ConfigData;
  updateField: (section: keyof ConfigData, field: string, value: any) => void;
  setFormData: React.Dispatch<React.SetStateAction<ConfigData | null>>;
}

export function AppearanceTab({ formData, updateField, setFormData }: Props) {
  return (
    <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="grid grid-cols-1 xl:grid-cols-2 gap-8">
      {/* LEFT COLUMN */}
      <div className="flex flex-col gap-8">
        
        {/* PANEL: TÀI NGUYÊN */}
        <div className="p-6 rounded-[24px] bg-[var(--m3-surface-container)] border border-[var(--m3-outline-variant)] shadow-lg flex flex-col gap-6">
          <h2 className="m3-title-medium text-[var(--m3-on-surface)] border-b border-[var(--m3-outline-variant)] pb-4">Tài nguyên</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="flex flex-col gap-4">
              <span className="m3-label-large opacity-80 text-[var(--m3-on-surface-variant)]">Avatar (Lấy từ Discord)</span>
              <div className="flex-1 rounded-[16px] bg-[var(--m3-surface-container-highest)] border border-[var(--m3-outline-variant)] flex flex-col items-center justify-center gap-2 text-[var(--m3-on-surface-variant)] p-4">
                <p className="text-xs text-center">Avatar của bạn được tự động lấy từ Discord ID của bạn.</p>
              </div>
            </div>
            
            <div className="flex flex-col gap-4">
              <span className="m3-label-large opacity-80 text-[var(--m3-on-surface-variant)]">Audio (Nhạc nền)</span>
              <div className="flex-1 rounded-[16px] bg-[var(--m3-surface-container-highest)] border border-[var(--m3-outline-variant)] flex flex-col items-center justify-center gap-2 text-[var(--m3-on-surface-variant)] p-4">
                <Music size={24} />
                <span className="text-xs text-center">Quản lý nhạc trong tab "Playlist" ở menu.</span>
              </div>
            </div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="flex flex-col gap-4">
              <div className="flex items-center justify-between">
                <span className="m3-label-large opacity-80 text-[var(--m3-on-surface-variant)]">Wallpaper</span>
                <div className="flex bg-[var(--m3-surface-container-highest)] rounded-full p-1 border border-[var(--m3-outline-variant)]">
                  <button className="px-3 py-1 rounded-full bg-[#444] text-[var(--m3-on-surface)] text-xs">Wallpaper</button>
                  <button className="px-3 py-1 rounded-full text-[var(--m3-on-surface-variant)] text-xs hover:text-[var(--m3-on-surface)]">Banner</button>
                </div>
              </div>
              <div className="h-24 rounded-[16px] bg-[var(--m3-surface-container-highest)] border border-[var(--m3-outline-variant)] overflow-hidden relative">
                {formData.theme.backgroundUrl && (
                   <img src={formData.theme.backgroundUrl} alt="Wallpaper" className="w-full h-full object-cover opacity-50" />
                )}
              </div>
              <button className="p-3 rounded-[16px] bg-[var(--m3-surface-container-highest)] hover:bg-[#303030] border border-[var(--m3-outline-variant)] text-[var(--m3-on-surface)] transition-colors flex items-center justify-center gap-2 text-sm">
                <Upload size={16} /> Tải file lên
              </button>
            </div>
            
            <div className="flex flex-col gap-4">
              <span className="m3-label-large opacity-80 text-[var(--m3-on-surface-variant)]">Cursor</span>
              <div className="flex-1 rounded-[16px] bg-[var(--m3-surface-container-highest)] border border-[var(--m3-outline-variant)] flex flex-col items-center justify-center gap-2 text-[var(--m3-on-surface-variant)] p-4 relative group">
                <select 
                  value={formData.theme.cursorStyle || 'glow'}
                  onChange={(e) => updateField('theme', 'cursorStyle', e.target.value)}
                  className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                >
                  <option value="none">None</option>
                  <option value="glow">Glow</option>
                  <option value="trail">Trail</option>
                </select>
                <div className="w-8 h-8 flex items-center justify-center text-[var(--m3-on-surface)]"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M3 3l7.07 16.97 2.51-7.39 7.39-2.51L3 3z"/></svg></div>
                <span className="text-xs">Hover để thử cursor!</span>
              </div>
            </div>
          </div>
        </div>

        {/* PANEL: BỐ CỤC */}
        <div className="p-6 rounded-[24px] bg-[var(--m3-surface-container)] border border-[var(--m3-outline-variant)] shadow-lg flex flex-col gap-6">
          <h2 className="m3-title-medium text-[var(--m3-on-surface)] border-b border-[var(--m3-outline-variant)] pb-4">Bố cục</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="flex flex-col gap-4">
              <span className="m3-label-large opacity-80 text-[var(--m3-on-surface-variant)]">Kiểu chữ</span>
              <select 
                value={formData.theme.fontFamily || 'Inter'}
                onChange={(e) => updateField('theme', 'fontFamily', e.target.value)}
                className="p-3 rounded-[16px] bg-[var(--m3-surface-container-highest)] border border-[var(--m3-outline-variant)] text-[var(--m3-on-surface)] outline-none"
              >
                <option value="Inter">Inter</option>
                <option value="Poppins">Poppins</option>
                <option value="Roboto Mono">Roboto Mono</option>
                <option value="Space Grotesk">Space Grotesk</option>
              </select>
              
              <span className="m3-label-large opacity-80 text-[var(--m3-on-surface-variant)] mt-2">Hiệu ứng nền</span>
              <select
                value={formData.theme.backgroundStyle || 'none'}
                onChange={(e) => updateField('theme', 'backgroundStyle', e.target.value)}
                className="p-3 rounded-[16px] bg-[var(--m3-surface-container-highest)] border border-[var(--m3-outline-variant)] text-[var(--m3-on-surface)] outline-none"
              >
                <option value="none">Chọn hiệu ứng nền</option>
                <option value="particles">Particles</option>
                <option value="matrix">Matrix</option>
                <option value="blobs">Blobs</option>
              </select>

              <span className="m3-label-large opacity-80 text-[var(--m3-on-surface-variant)] mt-2">Hiệu ứng tên</span>
              <select
                value={formData.theme.nameAnimation || 'fade'}
                onChange={(e) => updateField('theme', 'nameAnimation', e.target.value)}
                className="p-3 rounded-[16px] bg-[var(--m3-surface-container-highest)] border border-[var(--m3-outline-variant)] text-[var(--m3-on-surface)] outline-none"
              >
                <option value="fade">Chọn hiệu ứng tên</option>
                <option value="glow">Glow</option>
                <option value="typewriter">Typewriter</option>
                <option value="glitch">Glitch</option>
              </select>
            </div>

            <div className="flex flex-col gap-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="flex flex-col gap-2">
                  <span className="m3-label-large opacity-80 text-[var(--m3-on-surface-variant)]">Độ cong Card</span>
                  <select 
                    value={formData.theme.cardStyle || 'solid'}
                    onChange={(e) => updateField('theme', 'cardStyle', e.target.value)}
                    className="p-2 rounded-[16px] border border-[#2ea043] text-[#2ea043] bg-transparent text-xs text-center outline-none"
                  >
                    <option value="solid">Mặc định</option>
                    <option value="glass">Kính (Glassmorphism)</option>
                    <option value="neon">Neon</option>
                  </select>
                </div>
                
                <div className="flex flex-col gap-2">
                  <span className="m3-label-large opacity-80 text-[var(--m3-on-surface-variant)]">Căn card</span>
                  <select 
                    value={formData.theme.cardAlignment || 'center'}
                    onChange={(e) => updateField('theme', 'cardAlignment', e.target.value)}
                    className="p-2 rounded-[16px] border border-[#2ea043] text-[#2ea043] bg-transparent text-xs text-center outline-none"
                  >
                    <option value="left">Trái</option>
                    <option value="center">Giữa</option>
                    <option value="right">Phải</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4 mt-2">
                <div className="flex flex-col gap-2">
                  <span className="m3-label-large opacity-80 text-[var(--m3-on-surface-variant)]">Căn thông tin</span>
                  <select 
                    value={formData.theme.infoAlignment || 'col'}
                    onChange={(e) => updateField('theme', 'infoAlignment', e.target.value)}
                    className="p-2 rounded-[16px] border border-[#2ea043] text-[#2ea043] bg-transparent text-xs text-center outline-none"
                  >
                    <option value="row">Hàng</option>
                    <option value="col">Cột</option>
                  </select>
                </div>
                
                <div className="flex flex-col gap-2">
                  <span className="m3-label-large opacity-80 text-[var(--m3-on-surface-variant)]">Cài đặt phát sáng</span>
                  <button onClick={() => updateField('toggles', 'glowName', !(formData.toggles?.glowName))} className={`p-2 rounded-[16px] border text-xs ${formData.toggles?.glowName ? 'border-[#2ea043] text-[#2ea043]' : 'border-[var(--m3-outline-variant)] text-[var(--m3-on-surface-variant)]'}`}>Tên</button>
                  <button onClick={() => updateField('toggles', 'glowIcon', !(formData.toggles?.glowIcon))} className={`p-2 rounded-[16px] border text-xs ${formData.toggles?.glowIcon ? 'border-[#2ea043] text-[#2ea043]' : 'border-[var(--m3-outline-variant)] text-[var(--m3-on-surface-variant)]'}`}>Icon</button>
                </div>
              </div>
            </div>
          </div>
        </div>

      </div>

      {/* RIGHT COLUMN */}
      <div className="flex flex-col gap-8">
        
        {/* PANEL: THÔNG TIN */}
        <div className="p-6 rounded-[24px] bg-[var(--m3-surface-container)] border border-[var(--m3-outline-variant)] shadow-lg flex flex-col gap-6">
          <h2 className="m3-title-medium text-[var(--m3-on-surface)] border-b border-[var(--m3-outline-variant)] pb-4">Thông tin</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="flex flex-col gap-2">
              <label className="m3-label-large opacity-80 text-[var(--m3-on-surface-variant)]">Tên hiển thị</label>
              <DebouncedInput 
                type="text" 
                value={formData.profile.name} 
                onChange={(val: string) => updateField('profile', 'name', val)}
                className="p-3 rounded-[16px] bg-[var(--m3-surface-container-highest)] border border-[var(--m3-outline-variant)] text-[var(--m3-on-surface)] outline-none focus:border-[#0066ff]"
              />
            </div>
            <div className="flex flex-col gap-2">
              <label className="m3-label-large opacity-80 text-[var(--m3-on-surface-variant)]">Vị trí</label>
              <DebouncedInput 
                type="text" 
                value={formData.profile.location || ''} 
                onChange={(val: string) => updateField('profile', 'location', val)}
                className="p-3 rounded-[16px] bg-[var(--m3-surface-container-highest)] border border-[var(--m3-outline-variant)] text-[var(--m3-on-surface)] outline-none focus:border-[#0066ff]"
              />
            </div>
            <div className="flex flex-col gap-2 md:col-span-2">
              <label className="m3-label-large opacity-80 text-[var(--m3-on-surface-variant)]">Chữ vào trang</label>
              <DebouncedInput 
                type="text" 
                value={formData.profile.enterPageText || ''} 
                onChange={(val: string) => updateField('profile', 'enterPageText', val)}
                className="p-3 rounded-[16px] bg-[var(--m3-surface-container-highest)] border border-[var(--m3-outline-variant)] text-[var(--m3-on-surface)] outline-none focus:border-[#0066ff]"
              />
            </div>
            <div className="flex flex-col gap-2 md:col-span-2 relative">
              <div className="flex items-center justify-between">
                <label className="m3-label-large opacity-80 text-[var(--m3-on-surface-variant)]">Mô tả</label>
                <div className="flex gap-2">
                  <button className="px-3 py-1 rounded-full bg-[#444] text-[var(--m3-on-surface)] text-xs">Sửa</button>
                  <button className="px-3 py-1 rounded-full text-[var(--m3-on-surface-variant)] text-xs">Xem trước</button>
                </div>
              </div>
              <DebouncedTextarea 
                value={formData.profile.bio1} 
                onChange={(val: string) => updateField('profile', 'bio1', val)}
                rows={3}
                className="p-3 rounded-[16px] bg-[var(--m3-surface-container-highest)] border border-[var(--m3-outline-variant)] text-[var(--m3-on-surface)] outline-none focus:border-[#0066ff] resize-none"
              />
              <span className="absolute bottom-3 right-3 text-[10px] text-gray-500">{formData.profile.bio1?.length || 0} / 250 characters</span>
            </div>
          </div>
        </div>

        {/* GRID OF TOGGLES (KHÁC) & MÀU SẮC */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          
          {/* KHÁC */}
          <div className="p-6 rounded-[24px] bg-[var(--m3-surface-container)] border border-[var(--m3-outline-variant)] shadow-lg flex flex-col gap-6">
            <h2 className="m3-title-medium text-[var(--m3-on-surface)] border-b border-[var(--m3-outline-variant)] pb-4">Khác</h2>
            <div className="grid grid-cols-2 gap-y-4">
              {[
                { id: 'expandBio', label: 'Mở rộng Bio', group: 'toggles' },
                { id: 'likeSystem', label: 'Hệ thống like', group: 'toggles' },
                { id: 'monochromeIcons', label: 'Một màu icon', group: 'toggles' },
                { id: 'largeLinks', label: 'Liên kết lớn', group: 'toggles' },
                { id: 'titleEffect', label: 'Hiệu ứng title', group: 'toggles' },
                { id: 'volumeControl', label: 'Điều khiển âm lượng', group: 'toggles' },
                { id: 'descriptionWave', label: 'Sóng mô tả', group: 'toggles' },
                { id: 'showClickToEnter', label: 'Màn hình Welcome', group: 'layout' },
              ].map(toggle => {
                const isChecked = toggle.group === 'layout' 
                  ? formData.layout?.[toggle.id as keyof typeof formData.layout] !== false 
                  : formData.toggles?.[toggle.id as keyof typeof formData.toggles];
                return (
                  <div key={toggle.id} className="flex flex-col gap-2">
                    <span className="text-xs font-medium text-gray-300">{toggle.label}</span>
                    <button 
                      onClick={() => updateField(toggle.group as any, toggle.id, !isChecked)}
                      className={`w-10 h-5 rounded-full relative transition-colors ${isChecked ? 'bg-[#0066ff]' : 'bg-[#444]'}`}
                    >
                      <div className={`absolute top-0.5 w-4 h-4 rounded-full bg-white transition-all ${isChecked ? 'left-[22px]' : 'left-[2px]'}`} />
                    </button>
                  </div>
                );
              })}
            </div>
          </div>

          {/* CARD */}
          <div className="p-6 rounded-[24px] bg-[var(--m3-surface-container)] border border-[var(--m3-outline-variant)] shadow-lg flex flex-col gap-6">
            <h2 className="m3-title-medium text-[var(--m3-on-surface)] border-b border-[var(--m3-outline-variant)] pb-4">Card</h2>
            
            <div className="flex flex-col gap-6">
              <div className="flex flex-col gap-2">
                <div className="flex justify-between text-xs text-[var(--m3-on-surface-variant)]">
                  <span>Độ mờ</span>
                </div>
                <input 
                  type="range" min="0" max="100" step="20"
                  value={formData.theme.cardOpacity || 80}
                  onChange={(e) => updateField('theme', 'cardOpacity', parseInt(e.target.value))}
                  className="w-full accent-white"
                />
                <div className="flex justify-between text-[10px] text-gray-500 px-1">
                  <span>20%</span><span>40%</span><span>60%</span><span>80%</span>
                </div>
              </div>

              <div className="flex flex-col gap-2">
                <div className="flex justify-between text-xs text-[var(--m3-on-surface-variant)]">
                  <span>Độ blur</span>
                </div>
                <input 
                  type="range" min="0" max="100" step="25"
                  value={formData.theme.cardBlur || 25}
                  onChange={(e) => updateField('theme', 'cardBlur', parseInt(e.target.value))}
                  className="w-full accent-white"
                />
                <div className="flex justify-between text-[10px] text-gray-500 px-1">
                  <span>25px</span><span>50px</span><span>75px</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* MÀU SẮC */}
        <div className="p-6 rounded-[24px] bg-[var(--m3-surface-container)] border border-[var(--m3-outline-variant)] shadow-lg flex flex-col gap-6">
          <h2 className="m3-title-medium text-[var(--m3-on-surface)] border-b border-[var(--m3-outline-variant)] pb-4">Màu sắc</h2>
          <div className="grid grid-cols-2 gap-4">
            {[
              { id: 'descriptionColor', label: 'Mô tả', defaultVal: '#ffffff' },
              { id: 'displayNameColor', label: 'Tên hiển thị', defaultVal: '#ffffff' },
              { id: 'cardBackgroundColor', label: 'Card', defaultVal: '#1a1a1a' },
              { id: 'iconColor', label: 'Icon', defaultVal: '#ffffff' },
              { id: 'audioControlColor', label: 'Điều khiển audio', defaultVal: '#ffffff' },
              { id: 'backgroundColor', label: 'Nền', defaultVal: '#000000' },
              { id: 'backgroundEffectColor', label: 'Hiệu ứng nền', defaultVal: '#ffffff' }
            ].map(color => (
              <div key={color.id} className="flex flex-col gap-2">
                <span className="text-xs font-medium text-[var(--m3-on-surface-variant)]">{color.label}</span>
                <div className="flex items-center gap-2 p-2 rounded-[16px] bg-[var(--m3-surface-container-highest)] border border-[var(--m3-outline-variant)]">
                  <DebouncedInput 
                    type="color"
                    value={(formData.theme[color.id as keyof typeof formData.theme] as string) || color.defaultVal}
                    onChange={(val: string) => updateField('theme', color.id, val)}
                    className="w-6 h-6 rounded cursor-pointer border-none p-0 outline-none"
                  />
                  <DebouncedInput 
                    type="text" 
                    value={(formData.theme[color.id as keyof typeof formData.theme] as string) || color.defaultVal}
                    onChange={(val: string) => updateField('theme', color.id, val)}
                    className="bg-transparent text-[var(--m3-on-surface)] text-xs outline-none w-full uppercase"
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>

      {/* BOTTOM SECTION: GRID BUILDER */}
      <div className="xl:col-span-2 p-6 rounded-[24px] bg-[var(--m3-surface-container)] border border-[var(--m3-outline-variant)] shadow-lg flex flex-col gap-6 mt-4">
        <h2 className="m3-title-medium text-[var(--m3-on-surface)] border-b border-[var(--m3-outline-variant)] pb-4">Bố cục Grid (Kéo & Thả)</h2>
        <p className="text-sm text-[var(--m3-on-surface-variant)] -mt-2">Kéo thả để sắp xếp lại các card. Sử dụng dropdown để thay đổi kích thước của card trong hệ thống lưới 12 cột.</p>

        <Reorder.Group 
          axis="y" 
          values={formData.layout.cardLayouts || (formData.layout.cardOrder ? formData.layout.cardOrder.map(id => ({ id, colSpan: id === 'discord' ? 8 : 4, rowSpan: id === 'profile' ? 2 : 1 })) : [
            { id: 'profile', colSpan: 4, rowSpan: 2 },
            { id: 'discord', colSpan: 8, rowSpan: 1 },
            { id: 'projects', colSpan: 4, rowSpan: 1 },
            { id: 'playlist', colSpan: 4, rowSpan: 1 },
            { id: 'customCards', colSpan: 4, rowSpan: 1 }
          ])} 
          onReorder={(newLayouts) => updateField('layout', 'cardLayouts', newLayouts)}
          className="flex flex-col gap-3"
        >
          {(formData.layout.cardLayouts || (formData.layout.cardOrder ? formData.layout.cardOrder.map(id => ({ id, colSpan: id === 'discord' ? 8 : 4, rowSpan: id === 'profile' ? 2 : 1 })) : [
            { id: 'profile', colSpan: 4, rowSpan: 2 },
            { id: 'discord', colSpan: 8, rowSpan: 1 },
            { id: 'projects', colSpan: 4, rowSpan: 1 },
            { id: 'playlist', colSpan: 4, rowSpan: 1 },
            { id: 'customCards', colSpan: 4, rowSpan: 1 }
          ])).map((layoutItem) => (
            <Reorder.Item 
              key={layoutItem.id} 
              value={layoutItem}
              className="flex flex-col gap-4 p-5 bg-[var(--m3-surface-container-highest)] rounded-xl border border-[var(--m3-outline-variant)] cursor-grab active:cursor-grabbing hover:border-[#0066ff] transition-colors"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <span className="text-gray-500">⣿</span>
                  <span className="font-bold text-[var(--m3-on-surface)] capitalize">{layoutItem.id}</span>
                </div>
                <div className="flex items-center gap-4">
                  <span className="text-xs text-[var(--m3-on-surface-variant)] bg-[var(--m3-surface-container)] px-2 py-1 rounded-md border border-[var(--m3-outline-variant)]">
                    {layoutItem.colSpan} cột / {layoutItem.rowSpan || 1} hàng
                  </span>
                  <button 
                    onPointerDown={(e) => e.stopPropagation()}
                    onClick={() => {
                      const key = `show${layoutItem.id.charAt(0).toUpperCase() + layoutItem.id.slice(1)}`;
                      const isVisible = formData.layout[key as keyof typeof formData.layout] !== false;
                      updateField('layout', key, !isVisible);
                    }}
                    className={`flex items-center gap-2 px-3 py-1.5 rounded-[16px] border text-xs transition-colors ${formData.layout[`show${layoutItem.id.charAt(0).toUpperCase() + layoutItem.id.slice(1)}` as keyof typeof formData.layout] !== false ? 'bg-[#2ea043]/10 border-[#2ea043] text-[#2ea043]' : 'bg-transparent border-[var(--m3-outline-variant)] text-[var(--m3-on-surface-variant)]'}`}
                  >
                    <Eye size={14} className={formData.layout[`show${layoutItem.id.charAt(0).toUpperCase() + layoutItem.id.slice(1)}` as keyof typeof formData.layout] !== false ? '' : 'opacity-50'} />
                    {formData.layout[`show${layoutItem.id.charAt(0).toUpperCase() + layoutItem.id.slice(1)}` as keyof typeof formData.layout] !== false ? 'Hiển thị' : 'Đã ẩn'}
                  </button>
                </div>
              </div>
              
              <div className="flex flex-col gap-2 pl-6">
                <div className="flex items-center justify-between gap-4">
                  <label className="text-xs text-[var(--m3-on-surface-variant)] min-w-[50px]">Chiều rộng</label>
                  <select 
                    value={layoutItem.colSpan}
                    onPointerDown={(e) => e.stopPropagation()}
                    onChange={(e) => {
                      const currentLayouts = formData.layout.cardLayouts || (formData.layout.cardOrder ? formData.layout.cardOrder.map(id => ({ id, colSpan: id === 'discord' ? 8 : 4, rowSpan: id === 'profile' ? 2 : 1 })) : [
                        { id: 'profile', colSpan: 4, rowSpan: 2 }, { id: 'discord', colSpan: 8, rowSpan: 1 }, { id: 'projects', colSpan: 4, rowSpan: 1 }, { id: 'playlist', colSpan: 4, rowSpan: 1 }, { id: 'customCards', colSpan: 4, rowSpan: 1 }
                      ]);
                      const updated = currentLayouts.map(l => l.id === layoutItem.id ? { ...l, colSpan: parseInt(e.target.value) } : l);
                      updateField('layout', 'cardLayouts', updated);
                    }}
                    className="w-full bg-[var(--m3-surface-container)] text-[var(--m3-on-surface)] rounded-[16px] p-2 text-xs outline-none border border-[var(--m3-outline-variant)] focus:border-[#0066ff]"
                  >
                    {[1,2,3,4,5,6,7,8,9,10,11,12].map(n => <option key={n} value={n}>{n} {n === 1 ? 'Cột' : 'Cột'}</option>)}
                  </select>
                </div>
                <div className="flex items-center justify-between gap-4 mt-2">
                  <label className="text-xs text-[var(--m3-on-surface-variant)] min-w-[50px]">Chiều cao</label>
                  <select 
                    value={layoutItem.rowSpan || 1}
                    onPointerDown={(e) => e.stopPropagation()}
                    onChange={(e) => {
                      const currentLayouts = formData.layout.cardLayouts || (formData.layout.cardOrder ? formData.layout.cardOrder.map(id => ({ id, colSpan: id === 'discord' ? 8 : 4, rowSpan: id === 'profile' ? 2 : 1 })) : [
                        { id: 'profile', colSpan: 4, rowSpan: 2 }, { id: 'discord', colSpan: 8, rowSpan: 1 }, { id: 'projects', colSpan: 4, rowSpan: 1 }, { id: 'playlist', colSpan: 4, rowSpan: 1 }, { id: 'customCards', colSpan: 4, rowSpan: 1 }
                      ]);
                      const updated = currentLayouts.map(l => l.id === layoutItem.id ? { ...l, rowSpan: parseInt(e.target.value) } : l);
                      updateField('layout', 'cardLayouts', updated);
                    }}
                    className="w-full bg-[var(--m3-surface-container)] text-[var(--m3-on-surface)] rounded-[16px] p-2 text-xs outline-none border border-[var(--m3-outline-variant)] focus:border-[#0066ff]"
                  >
                    {[1,2,3,4,5,6].map(n => <option key={n} value={n}>{n} {n === 1 ? 'Hàng' : 'Hàng'}</option>)}
                  </select>
                </div>
              </div>
            </Reorder.Item>
          ))}
        </Reorder.Group>
      </div>

      {/* Hiển thị Card section has been integrated into Grid Builder */}

    </motion.div>
  );
}
