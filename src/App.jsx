import React, { useState } from 'react';
import FormRenderer from './FormRenderer';
import './App.css';

// Sample form definition based on the specification
const sampleFormDefinition = [
  {
    "cmd": "heading",
    "type": "groupwithspacer",
    "text": "House Inspection Form"
  },
  {
    "cmd": "field",
    "type": "text",
    "groupPath": "address",
    "text": "House Address"
  },
  {
    "cmd": "field",
    "type": "list",
    "groupPath": "style",
    "text": "House Style",
    "list": [
      {"text": "Ranch Style", "value": "Ranch" },
      {"text": "Colonial Style", "value": "Colonial" },
      {"text": "Farmhouse", "value": "Farmhouse" },
      {"text": "Victorian", "value": "Victorian" },
      {"text": "Cape Cod", "value": "Cape Cod" },
      {"text": "Cottage", "value": "Cottage" }
    ]
  },
  {
    "cmd": "heading",
    "type": "groupwithline",
    "text": "Bedrooms"
  },
  {
    "cmd": "field",
    "type": "number",
    "groupPath": "numberOfBedrooms",
    "text": "Number of Bedrooms"
  },
  {
    "cmd": "dataGroupStart",
    "arrayname": "bedrooms",
    "text": "Bedroom Details",
    "newmsg": "Add a New Bedroom"
  },
  {
    "cmd": "heading",
    "text": "Bedroom #{$groupindex+1}",
    "type": "section"
  },
  {
    "cmd": "field",
    "type": "text",
    "groupPath": "BRname",
    "text": "Bedroom Name/Label"
  },
  {
    "cmd": "field",
    "type": "number",
    "groupPath": "BRsize",
    "text": "Bedroom Size (sq ft)"
  },
  {
    "cmd": "field",
    "type": "photo",
    "groupPath": "BRphoto",
    "text": "Photo of Bedroom"
  },
  {
    "cmd": "dataGroupEnd"
  },
  {
    "cmd": "heading",
    "type": "groupwithspacer",
    "text": "General House Inspection"
  },
  {
    "cmd": "field",
    "type": "buttonlist",
    "groupPath": "roof",
    "text": "Roof Condition",
    "list": [
      {"text":"Good", "value": "Good" },
      {"text":"Average", "value": "Average" },
      {"text":"Poor", "value": "Poor" }
    ]
  },
  {
    "cmd": "field",
    "type": "photo",
    "groupPath": "exterior",
    "text": "Photo of Exterior"
  },
  {
    "cmd": "changeStatus",
    "target": "submitted",
    "text": "Submit Inspection Report"
  }
];

// Sample form data to initialize with
const initialFormData = {
  address: '',
  style: '',
  numberOfBedrooms: '',
  bedrooms: [
    { BRname: '', BRsize: '', BRphoto: '' }
  ],
  roof: '',
  exterior: ''
};

function App() {
  const [formData, setFormData] = useState(initialFormData);
  const [submitted, setSubmitted] = useState(false);

  const handleInputChange = (groupPath, value) => {
    setFormData(prev => ({
      ...prev,
      [groupPath]: value
    }));
  };

  const handleGroupChange = (arrayname, index, groupPath, value) => {
    setFormData(prev => {
      const newData = { ...prev };
      newData[arrayname][index][groupPath] = value;
      return newData;
    });
  };

  const addGroupItem = (arrayname) => {
    setFormData(prev => {
      const newData = { ...prev };
      newData[arrayname].push({});
      return newData;
    });
  };

  const removeGroupItem = (arrayname, index) => {
    setFormData(prev => {
      const newData = { ...prev };
      newData[arrayname].splice(index, 1);
      return newData;
    });
  };

  const handleSubmit = () => {
    console.log('Form submitted:', formData);
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="app">
        <div className="success-message">
          <h2>Form Submitted Successfully!</h2>
          <p>Your inspection report has been submitted.</p>
          <button onClick={() => setSubmitted(false)}>Submit Another Form</button>
        </div>
      </div>
    );
  }

  return (
    <div className="app">
      <header className="app-header">
        <h1>AI Form Generator</h1>
        <p>Dynamic form renderer based on JSON specifications</p>
      </header>
      
      <main className="app-main">
        <FormRenderer 
          formDefinition={sampleFormDefinition}
          formData={formData}
          onChange={handleInputChange}
          onGroupChange={handleGroupChange}
          addGroupItem={addGroupItem}
          removeGroupItem={removeGroupItem}
          onSubmit={handleSubmit}
        />
      </main>
    </div>
  );
}

export default App;