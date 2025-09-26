import React, { useState } from 'react';
import FieldComponent from './FieldComponent';

const FormRenderer = ({ 
  formDefinition, 
  formData, 
  onChange, 
  onGroupChange, 
  addGroupItem, 
  removeGroupItem,
  onSubmit 
}) => {
  const [groupItems, setGroupItems] = useState({});

  // Process data groups
  const processGroups = (commands) => {
    const result = [];
    let i = 0;
    
    while (i < commands.length) {
      if (commands[i].cmd === 'dataGroupStart') {
        const group = commands[i];
        const arrayname = group.arrayname;
        
        // Create group items if not exists
        if (!groupItems[arrayname]) {
          setGroupItems(prev => ({
            ...prev,
            [arrayname]: formData[arrayname] || []
          }));
        }
        
        const groupEndIndex = commands.findIndex((cmd, idx) => 
          idx > i && cmd.cmd === 'dataGroupEnd'
        );
        
        if (groupEndIndex !== -1) {
          const groupCommands = commands.slice(i + 1, groupEndIndex);
          
          // Add group header
          result.push(
            <div key={`group-${arrayname}`} className="form-group">
              <h3>{group.text}</h3>
              <p>{group.newmsg}</p>
              
              {/* Render each item in the group */}
              {groupItems[arrayname]?.map((item, index) => (
                <div key={index} className="group-item">
                  <button 
                    className="remove-item"
                    onClick={() => removeGroupItem(arrayname, index)}
                  >
                    Remove
                  </button>
                  
                  {/* Render commands within group */}
                  {groupCommands.map((cmd, cmdIndex) => {
                    if (cmd.cmd === 'heading') {
                      return (
                        <h4 key={cmdIndex} className={`heading-${cmd.type}`}>
                          {cmd.text.replace('{$groupindex+1}', index + 1)}
                        </h4>
                      );
                    }
                    
                    if (cmd.cmd === 'field') {
                      const groupPath = cmd.groupPath;
                      return (
                        <FieldComponent
                          key={cmdIndex}
                          command={cmd}
                          value={formData[arrayname]?.[index]?.[groupPath] || ''}
                          onChange={(value) => onGroupChange(arrayname, index, groupPath, value)}
                        />
                      );
                    }
                    
                    return null;
                  })}
                </div>
              ))}
              
              <button 
                className="add-item"
                onClick={() => addGroupItem(arrayname)}
              >
                {group.newmsg}
              </button>
            </div>
          );
          
          i = groupEndIndex;
        }
      } else {
        const cmd = commands[i];
        
        if (cmd.cmd === 'heading') {
          result.push(
            <h2 
              key={i} 
              className={`heading-${cmd.type}`}
            >
              {cmd.text}
            </h2>
          );
        } else if (cmd.cmd === 'field') {
          const groupPath = cmd.groupPath;
          result.push(
            <FieldComponent
              key={i}
              command={cmd}
              value={formData[groupPath] || ''}
              onChange={(value) => onChange(groupPath, value)}
            />
          );
        } else if (cmd.cmd === 'changeStatus') {
          result.push(
            <button 
              key={i} 
              className="submit-button"
              onClick={onSubmit}
            >
              {cmd.text}
            </button>
          );
        }
        
        i++;
      }
    }
    
    return result;
  };

  return (
    <div className="form-renderer">
      {processGroups(formDefinition)}
    </div>
  );
};

export default FormRenderer;
