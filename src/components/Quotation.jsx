import React from 'react';
import EditableText from './EditableText';
import { Phone, Mail, Monitor, Code, ShieldCheck, CreditCard, Plus, Trash2, Eye, EyeOff } from 'lucide-react';
import './Quotation.css'; 

const Quotation = ({ data, updateField, updateArrayItem, removeArrayItem, addArrayItem, updatePackageItem, addHardwarePackage, removeHardwarePackage, addHardwareItem, removeHardwareItem, updateHardwarePackageField }) => {

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-LK', { style: 'currency', currency: 'LKR', minimumFractionDigits: 0 }).format(amount).replace('LKR', 'Rs.');
  };

  return (
    <div className="a4-page">
      {/* Header */}
      <header className="q-header">
        <div className="q-company-info">
          <div className="q-logo-container" style={{ height: '120px' }}>
            <img src="/logo.png" alt="ZenSys Solutions" className="q-logo" style={{ filter: 'invert(1) hue-rotate(180deg)', objectFit: 'contain' }} />
          </div>
          <div className="q-contact">
            <div className="q-contact-item">
              <Phone size={14} /> <EditableText value={data.company.phone} onChange={(v) => updateField('company', 'phone', v)} />
            </div>
            <div className="q-contact-item">
              <Mail size={14} /> <EditableText value={data.company.email} onChange={(v) => updateField('company', 'email', v)} />
            </div>
          </div>
        </div>
        
        <div className="q-title-section">
          <div>
            <h1>QUOTATION</h1>
            <div className="q-date">
              Date: <EditableText value={data.client.date} onChange={(v) => updateField('client', 'date', v)} />
            </div>
          </div>
          <div className="q-client-details" style={{ marginTop: '10px', textAlign: 'right', fontSize: '0.9rem' }}>
            <div><strong>For:</strong></div>
            <EditableText value={data.client.name} onChange={(v) => updateField('client', 'name', v)} /><br/>
            <EditableText value={data.client.address} multiline onChange={(v) => updateField('client', 'address', v)} />
          </div>
        </div>
      </header>

      {/* Hardware Packages */}
      {data.hardware.enabled && (
        <section className="q-section">
          <h2 className="q-section-title">
            <Monitor size={18} /> <EditableText value={data.hardware.title} onChange={(v) => updateField('hardware', 'title', v)} />
          </h2>
          
          {data.hardware.packages.map((pkg) => {
            const pkgTotal = pkg.items.reduce((sum, item) => sum + (item.qty * item.unitPrice), 0);
            return (
              <div key={pkg.id} className="q-package">
                <h3 className="q-package-title" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <EditableText value={pkg.title} onChange={(v) => updateHardwarePackageField(pkg.id, 'title', v)} style={{ flex: 1 }} />
                  <div style={{ display: 'flex', gap: '5px' }}>
                    <button className="btn btn-outline no-print" style={{ padding: '2px 5px', fontSize: '0.8rem', color: pkg.showTotal === false ? '#888' : 'var(--primary-color)', borderColor: pkg.showTotal === false ? '#888' : 'var(--primary-color)' }} onClick={() => updateHardwarePackageField(pkg.id, 'showTotal', pkg.showTotal === false ? true : false)} title={pkg.showTotal === false ? "Show Total" : "Hide Total"}>
                      {pkg.showTotal === false ? <EyeOff size={14} /> : <Eye size={14} />}
                    </button>
                    <button className="btn btn-outline no-print" style={{ padding: '2px 5px', fontSize: '0.8rem', color: '#ff4d4f', borderColor: '#ff4d4f' }} onClick={() => removeHardwarePackage(pkg.id)} title="Remove Package">
                      <Trash2 size={14} />
                    </button>
                  </div>
                </h3>
                <table className="q-table">
                  <thead>
                    <tr>
                      <th>ITEM</th>
                      <th>QTY</th>
                      <th>UNIT PRICE</th>
                      <th>TOTAL</th>
                      <th>WARRANTY</th>
                    </tr>
                  </thead>
                  <tbody>
                    {pkg.items.map((item) => (
                      <tr key={item.id}>
                        <td><EditableText value={item.name} onChange={(v) => updatePackageItem(pkg.id, item.id, 'name', v)} /></td>
                        <td><EditableText value={item.qty.toString()} onChange={(v) => updatePackageItem(pkg.id, item.id, 'qty', parseInt(v.replace(/,/g, '')) || 0)} /></td>
                        <td><EditableText value={item.unitPrice.toString()} onChange={(v) => updatePackageItem(pkg.id, item.id, 'unitPrice', parseInt(v.replace(/,/g, '')) || 0)} /></td>
                        <td>{formatCurrency(item.qty * item.unitPrice)}</td>
                        <td style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
                          <EditableText value={item.warranty} onChange={(v) => updatePackageItem(pkg.id, item.id, 'warranty', v)} />
                          <button className="btn btn-outline no-print" style={{ padding: '2px 4px', border: 'none', color: '#ff4d4f' }} onClick={() => removeHardwareItem(pkg.id, item.id)} title="Remove Item">
                            <Trash2 size={12} />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
                <div style={{ padding: '5px 15px' }} className="no-print">
                  <button className="btn btn-outline" style={{ fontSize: '0.8rem', padding: '4px 8px' }} onClick={() => addHardwareItem(pkg.id)}>
                    <Plus size={14} /> Add Item
                  </button>
                </div>
                {pkg.showTotal !== false && (
                  <div className="q-package-total">
                    <span>PACKAGE TOTAL</span>
                    <span className="q-total-amount">{formatCurrency(pkgTotal)}</span>
                  </div>
                )}
              </div>
            );
          })}
          <div className="no-print" style={{ marginTop: '10px' }}>
            <button className="btn btn-outline" onClick={addHardwarePackage} style={{ width: '100%', borderStyle: 'dashed' }}>
              <Plus size={16} /> Add Hardware Package
            </button>
          </div>
        </section>
      )}

      {/* Software Packages */}
      {data.software.enabled && (
        <section className="q-section">
          <h2 className="q-section-title">
            <Code size={18} /> <EditableText value={data.software.title} onChange={(v) => updateField('software', 'title', v)} />
          </h2>
          
          <div className="q-software-grid">
            <div className="q-software-options">
              {data.software.options.map((opt) => (
                <div key={opt.id} className="q-software-option">
                  <h4><EditableText value={opt.title} onChange={(v) => updateArrayItem('software', 'options', opt.id, 'title', v)} /></h4>
                  <div className="q-software-price">
                    <EditableText value={opt.description} onChange={(v) => updateArrayItem('software', 'options', opt.id, 'description', v)} />
                    {' '}
                    {opt.isOffer && opt.originalPrice && (
                      <span className="q-strikethrough">Rs. <EditableText value={opt.originalPrice.toString()} onChange={(v) => updateArrayItem('software', 'options', opt.id, 'originalPrice', parseInt(v.replace(/,/g, '')) || 0)} /></span>
                    )}
                    {' '}
                    <span className="q-current-price">Rs. <EditableText value={opt.price.toString()} onChange={(v) => updateArrayItem('software', 'options', opt.id, 'price', parseInt(v.replace(/,/g, '')) || 0)} /> {opt.isOffer ? '(Offer)' : ''}</span>
                  </div>
                  <div className="q-software-subtext">
                    <EditableText value={opt.subtext} onChange={(v) => updateArrayItem('software', 'options', opt.id, 'subtext', v)} />
                  </div>
                </div>
              ))}
            </div>
            
            <div className="q-software-features">
              <h4><EditableText value={data.software.featuresTitle} onChange={(v) => updateField('software', 'featuresTitle', v)} /></h4>
              <ul className="q-feature-list">
                {data.software.features.map(f => (
                  <li key={f.id}>
                    <span className="q-bullet">▹</span>
                    <EditableText value={f.text} onChange={(v) => updateArrayItem('software', 'features', f.id, 'text', v)} />
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>
      )}

      {/* Bottom Grid */}
      <div className="q-bottom-grid">
        {data.benefits.enabled && (
          <section className="q-section">
            <h2 className="q-section-title">
              <ShieldCheck size={18} /> <EditableText value={data.benefits.title} onChange={(v) => updateField('benefits', 'title', v)} />
            </h2>
            <div className="q-box">
              <ul className="q-feature-list">
                {data.benefits.items.map(b => (
                  <li key={b.id}>
                    <span className="q-bullet">▹</span>
                    <EditableText value={b.text} onChange={(v) => updateArrayItem('benefits', 'items', b.id, 'text', v)} />
                  </li>
                ))}
              </ul>
            </div>
          </section>
        )}

        {data.paymentTerms.enabled && (
          <section className="q-section">
            <h2 className="q-section-title">
              <CreditCard size={18} /> <EditableText value={data.paymentTerms.title} onChange={(v) => updateField('paymentTerms', 'title', v)} />
            </h2>
            <div className="q-box">
              <ul className="q-feature-list">
                {data.paymentTerms.items.map(p => (
                  <li key={p.id}>
                    <span className="q-bullet">▹</span>
                    <EditableText value={p.text} onChange={(v) => updateArrayItem('paymentTerms', 'items', p.id, 'text', v)} />
                  </li>
                ))}
              </ul>
            </div>
          </section>
        )}
      </div>

      {/* Footer */}
      <footer className="q-footer">
        <h3><EditableText value={data.footer.thanks} onChange={(v) => updateField('footer', 'thanks', v)} /></h3>
        <p><EditableText value={data.footer.subtext} onChange={(v) => updateField('footer', 'subtext', v)} /></p>
      </footer>
    </div>
  );
};

export default Quotation;
