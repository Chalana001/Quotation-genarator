import React, { useState, useRef, useEffect } from 'react';

const EditableText = ({ value, onChange, className, style, multiline = false, placeholder = "Enter text..." }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [currentValue, setCurrentValue] = useState(value);
  const inputRef = useRef(null);

  useEffect(() => {
    setCurrentValue(value);
  }, [value]);

  useEffect(() => {
    if (isEditing && inputRef.current) {
      inputRef.current.focus();
    }
  }, [isEditing]);

  const handleBlur = () => {
    setIsEditing(false);
    if (currentValue !== value) {
      onChange(currentValue);
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !multiline) {
      inputRef.current.blur();
    }
    if (e.key === 'Escape') {
      setCurrentValue(value);
      setIsEditing(false);
    }
  };

  if (isEditing) {
    if (multiline) {
      return (
        <textarea
          ref={inputRef}
          value={currentValue}
          onChange={(e) => setCurrentValue(e.target.value)}
          onBlur={handleBlur}
          onKeyDown={handleKeyDown}
          className={`editable-input ${className}`}
          style={{ width: '100%', minHeight: '60px', ...style }}
          placeholder={placeholder}
        />
      );
    }
    return (
      <input
        ref={inputRef}
        type="text"
        value={currentValue}
        onChange={(e) => setCurrentValue(e.target.value)}
        onBlur={handleBlur}
        onKeyDown={handleKeyDown}
        className={`editable-input ${className}`}
        style={{ width: '100%', ...style }}
        placeholder={placeholder}
      />
    );
  }

  return (
    <span
      onClick={() => setIsEditing(true)}
      className={`editable-text ${className}`}
      style={{ cursor: 'pointer', minHeight: '1em', display: 'inline-block', ...style }}
      title="Click to edit"
    >
      {value || <span style={{ opacity: 0.5 }}>{placeholder}</span>}
    </span>
  );
};

export default EditableText;
