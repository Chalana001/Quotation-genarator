import React, { useState, useRef, useEffect } from 'react';
import { useReactToPrint } from 'react-to-print';
import Sidebar from './components/Sidebar';
import Quotation from './components/Quotation';
import { getDefaultState } from './defaultState';
import './App.css';

function App() {
  const [data, setData] = useState(getDefaultState());
  const [theme, setTheme] = useState('dark');
  const contentRef = useRef(null);

  // Apply theme to document body
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  // Handle PDF Export
  const handlePrint = useReactToPrint({
    contentRef: contentRef,
    documentTitle: `Quotation_${data.client.name.replace(/\\s+/g, '_')}`,
  });

  const toggleTheme = () => {
    setTheme(prev => prev === 'dark' ? 'light' : 'dark');
  };

  const resetData = () => {
    if (window.confirm("Are you sure you want to reset to default settings? All custom changes will be lost.")) {
      setData(getDefaultState());
    }
  };

  // State updaters
  const updateField = (section, field, value) => {
    setData(prev => ({
      ...prev,
      [section]: {
        ...prev[section],
        [field]: value
      }
    }));
  };

  const updateArrayItem = (section, arrayName, itemId, field, value) => {
    setData(prev => {
      const newArray = prev[section][arrayName].map(item => 
        item.id === itemId ? { ...item, [field]: value } : item
      );
      return {
        ...prev,
        [section]: {
          ...prev[section],
          [arrayName]: newArray
        }
      };
    });
  };

  const updatePackageItem = (pkgId, itemId, field, value) => {
    setData(prev => {
      const newPackages = prev.hardware.packages.map(pkg => {
        if (pkg.id === pkgId) {
          const newItems = pkg.items.map(item => 
            item.id === itemId ? { ...item, [field]: value } : item
          );
          return { ...pkg, items: newItems };
        }
        return pkg;
      });
      return {
        ...prev,
        hardware: {
          ...prev.hardware,
          packages: newPackages
        }
      };
    });
  };

  const addHardwarePackage = () => {
    setData(prev => ({
      ...prev,
      hardware: {
        ...prev.hardware,
        packages: [
          ...prev.hardware.packages,
          {
            id: crypto.randomUUID(),
            title: `PACKAGE 0${prev.hardware.packages.length + 1} - New Package`,
            showTotal: true,
            items: [
              { id: crypto.randomUUID(), name: 'New Item', qty: 1, unitPrice: 0, warranty: '-' }
            ]
          }
        ]
      }
    }));
  };

  const removeHardwarePackage = (pkgId) => {
    setData(prev => ({
      ...prev,
      hardware: {
        ...prev.hardware,
        packages: prev.hardware.packages.filter(p => p.id !== pkgId)
      }
    }));
  };

  const addHardwareItem = (pkgId) => {
    setData(prev => ({
      ...prev,
      hardware: {
        ...prev.hardware,
        packages: prev.hardware.packages.map(pkg => 
          pkg.id === pkgId 
            ? { ...pkg, items: [...pkg.items, { id: crypto.randomUUID(), name: 'New Item', qty: 1, unitPrice: 0, warranty: '-' }] }
            : pkg
        )
      }
    }));
  };

  const removeHardwareItem = (pkgId, itemId) => {
    setData(prev => ({
      ...prev,
      hardware: {
        ...prev.hardware,
        packages: prev.hardware.packages.map(pkg => 
          pkg.id === pkgId 
            ? { ...pkg, items: pkg.items.filter(i => i.id !== itemId) }
            : pkg
        )
      }
    }));
  };

  const updateHardwarePackageField = (pkgId, field, value) => {
    setData(prev => ({
      ...prev,
      hardware: {
        ...prev.hardware,
        packages: prev.hardware.packages.map(pkg => 
          pkg.id === pkgId 
            ? { ...pkg, [field]: value }
            : pkg
        )
      }
    }));
  };

  return (
    <div className="app-container">
      <Sidebar 
        data={data}
        updateField={updateField}
        resetData={resetData}
        handlePrint={handlePrint}
        theme={theme}
        toggleTheme={toggleTheme}
      />
      <main className="main-content">
        <div ref={contentRef} style={{ width: '100%', display: 'flex', justifyContent: 'center' }}>
          <Quotation 
            data={data}
            updateField={updateField}
            updateArrayItem={updateArrayItem}
            updatePackageItem={updatePackageItem}
            addHardwarePackage={addHardwarePackage}
            removeHardwarePackage={removeHardwarePackage}
            addHardwareItem={addHardwareItem}
            removeHardwareItem={removeHardwareItem}
            updateHardwarePackageField={updateHardwarePackageField}
          />
        </div>
      </main>
    </div>
  );
}

export default App;
