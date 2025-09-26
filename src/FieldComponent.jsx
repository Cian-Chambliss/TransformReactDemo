import React, { useState } from 'react';

const FieldComponent = ({ command, value, onChange }) => {
  const [inputValue, setInputValue] = useState(value);
  
  // Handle input changes
  const handleChange = (e) => {
    const newValue = e.target.value;
    setInputValue(newValue);
    onChange(newValue);
  };
  
  // Handle date/time now button click
  const handleTimeNowClick = () => {
    const now = new Date();
    const formattedDate = now.toISOString().slice(0, 16).replace('T', ' ');
    setInputValue(formattedDate);
    onChange(formattedDate);
  };
  
  // Render based on field type
  switch (command.type) {
    case 'text':
      return (
        <div className="form-field">
          <label>{command.text}</label>
          <input 
            type="text" 
            value={inputValue} 
            onChange={handleChange}
          />
        </div>
      );
      
    case 'number':
      return (
        <div className="form-field">
          <label>{command.text}</label>
          <input 
            type="number" 
            value={inputValue} 
            onChange={handleChange}
          />
        </div>
      );
      
    case 'list':
      return (
        <div className="form-field">
          <label>{command.text}</label>
          <select value={inputValue} onChange={handleChange}>
            <option value="">Select an option</option>
            {command.list?.map((item, index) => (
              <option key={index} value={item.value}>
                {item.label || item.value}
              </option>
            ))}
          </select>
        </div>
      );
      
    case 'buttonlist':
      return (
        <div className="form-field">
          <label>{command.text}</label>
          <div className="button-list">
            {command.list?.map((item, index) => (
              <button
                key={index}
                type="button"
                className={`btn ${inputValue === item.value ? 'active' : ''}`}
                onClick={() => {
                  setInputValue(item.value);
                  onChange(item.value);
                }}
              >
                {item.label || item.value}
              </button>
            ))}
          </div>
        </div>
      );
      
    case 'photo':
      return (
        <div className="form-field">
          <label>{command.text}</label>
          <input 
            type="file" 
            accept="image/*"
            onChange={(e) => {
              const file = e.target.files[0];
              if (file) {
                const reader = new FileReader();
                reader.onload = (event) => {
                  setInputValue(event.target.result);
                  onChange(event.target.result);
                };
                reader.readAsDataURL(file);
              }
            }}
          />
        </div>
      );
      
    case 'date':
      return (
        <div className="form-field">
          <label>{command.text}</label>
          <input 
            type="date" 
            value={inputValue} 
            onChange={handleChange}
          />
        </div>
      );
      
    case 'datetime':
      return (
        <div className="form-field">
          <label>{command.text}</label>
          <input 
            type="datetime-local" 
            value={inputValue} 
            onChange={handleChange}
          />
        </div>
      );
      
    case 'time':
      return (
        <div className="form-field">
          <label>{command.text}</label>
          <input 
            type="time" 
            value={inputValue} 
            onChange={handleChange}
          />
        </div>
      );
      
    case 'textarea':
      return (
        <div className="form-field">
          <label>{command.text}</label>
          <textarea 
            value={inputValue} 
            onChange={handleChange}
            rows="4"
          />
        </div>
      );
      
    case 'checkbox':
      return (
        <div className="form-field checkbox-field">
          <label>
            <input 
              type="checkbox" 
              checked={inputValue === 'true'} 
              onChange={(e) => {
                const newValue = e.target.checked ? 'true' : 'false';
                setInputValue(newValue);
                onChange(newValue);
              }}
            />
            {command.text}
          </label>
        </div>
      );
      
    case 'radio':
      return (
        <div className="form-field">
          <label>{command.text}</label>
          <div className="radio-group">
            {command.list?.map((item, index) => (
              <label key={index} className="radio-label">
                <input 
                  type="radio" 
                  name={command.groupName}
                  checked={inputValue === item.value}
                  onChange={() => {
                    setInputValue(item.value);
                    onChange(item.value);
                  }}
                />
                {item.label || item.value}
              </label>
            ))}
          </div>
        </div>
      );
      
    case 'time':
      return (
        <div className="form-field">
          <label>{command.text}</label>
          <input 
            type="time" 
            value={inputValue} 
            onChange={handleChange}
          />
        </div>
      );
      
    case 'timenow':
      return (
        <div className="form-field">
          <label>{command.text}</label>
          <input 
            type="text" 
            value={inputValue} 
            readOnly
          />
          <button 
            type="button" 
            onClick={handleTimeNowClick}
          >
            Set to Now
          </button>
        </div>
      );
      
    default:
      return (
        <div className="form-field">
          <label>{command.text}</label>
          <input 
            type="text" 
            value={inputValue} 
            onChange={handleChange}
          />
        </div>
      );
  }
};

export default FieldComponent;