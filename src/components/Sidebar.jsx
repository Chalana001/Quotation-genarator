import React from 'react';
import { Download, RefreshCw, Moon, Sun, Image as ImageIcon } from 'lucide-react';

const Sidebar = ({ data, updateField, resetData, handlePrint, theme, toggleTheme }) => {

  const handleLogoUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        updateField('company', 'logo', reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <aside className="sidebar no-print">
      <h2>Controls</h2>
      
      <div className="control-group">
        <button className="btn" onClick={handlePrint}>
          <Download size={18} /> Export as PDF
        </button>
      </div>

      <div className="control-group">
        <label>Theme</label>
        <button className="btn btn-outline" onClick={toggleTheme}>
          {theme === 'dark' ? <><Sun size={16} /> Light Mode</> : <><Moon size={16} /> Dark Mode</>}
        </button>
      </div>

      <div className="control-group">
        <label>Sections Toggle</label>
        <label>
          <input 
            type="checkbox" 
            checked={data.hardware.enabled} 
            onChange={(e) => updateField('hardware', 'enabled', e.target.checked)} 
          />
          Hardware Packages
        </label>
        <label>
          <input 
            type="checkbox" 
            checked={data.software.enabled} 
            onChange={(e) => updateField('software', 'enabled', e.target.checked)} 
          />
          Software Packages
        </label>
        <label>
          <input 
            type="checkbox" 
            checked={data.benefits.enabled} 
            onChange={(e) => updateField('benefits', 'enabled', e.target.checked)} 
          />
          Benefits Section
        </label>
        <label>
          <input 
            type="checkbox" 
            checked={data.paymentTerms.enabled} 
            onChange={(e) => updateField('paymentTerms', 'enabled', e.target.checked)} 
          />
          Payment Terms
        </label>
      </div>

      <div className="control-group" style={{ marginTop: 'auto' }}>
        <button className="btn btn-outline" onClick={resetData}>
          <RefreshCw size={16} /> Reset to Defaults
        </button>
        <small style={{ color: 'var(--text-muted)', marginTop: '5px', textAlign: 'center' }}>
          Restores default quotation state
        </small>
      </div>
    </aside>
  );
};

export default Sidebar;
