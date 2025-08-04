import { useState } from 'react';
import './App.css';

function App() {
  const [feature, setFeature] = useState('');
  const [userStories, setUserStories] = useState([]);
  const [storyInput, setStoryInput] = useState('');
  const [acceptanceCriteria, setAcceptanceCriteria] = useState({});
  const [engineeringFeature, setEngineeringFeature] = useState('');
  const [technique, setTechnique] = useState('workflow');

  // Add user story
  const addUserStory = () => {
    if (storyInput.trim()) {
      setUserStories([...userStories, storyInput]);
      setStoryInput('');
    }
  };

  // Split feature into user stories using selected technique
  const splitFeatureIntoStories = () => {
    if (!feature.trim()) return;
    let generatedStories = [];
    switch (technique) {
      case 'workflow':
        generatedStories = feature.split('.').map(s => s.trim()).filter(Boolean).map((s, i) => `As a user, I want to ${s.toLowerCase()}`);
        break;
      case 'businessRules':
        generatedStories = feature.split(',').map(s => s.trim()).filter(Boolean).map((s, i) => `As a user, I want to handle business rule: ${s}`);
        break;
      case 'dataVariations':
        generatedStories = feature.split(' and ').map(s => s.trim()).filter(Boolean).map((s, i) => `As a user, I want to process data variation: ${s}`);
        break;
      case 'userRoles':
        generatedStories = feature.split(' for ').map(s => s.trim()).filter(Boolean).map((s, i) => `As a role, I want to ${s}`);
        break;
      case 'crud':
        generatedStories = ['create', 'read', 'update', 'delete'].map(op => `As a user, I want to ${op} ${feature}`);
        break;
      case 'happyEdge':
        generatedStories = [
          `As a user, I want to successfully ${feature}`,
          `As a user, I want to see an error if ${feature} fails`
        ];
        break;
      case 'performance':
        generatedStories = [
          `As a user, I want a basic version of ${feature}`,
          `As a user, I want an advanced version of ${feature}`
        ];
        break;
      case 'interfaces':
        generatedStories = [
          `As a web user, I want to ${feature}`,
          `As a mobile user, I want to ${feature}`,
          `As an API user, I want to ${feature}`
        ];
        break;
      case 'deferPerformance':
        generatedStories = [
          `As a user, I want a working version of ${feature}`,
          `As a user, I want an optimized version of ${feature}`
        ];
        break;
      default:
        generatedStories = [`As a user, I want to ${feature}`];
    }
    setUserStories([...userStories, ...generatedStories]);
  };

  // Add acceptance criteria to a story
  const addCriteria = (idx, criteria) => {
    setAcceptanceCriteria({
      ...acceptanceCriteria,
      [idx]: [...(acceptanceCriteria[idx] || []), criteria]
    });
  };

  // Create engineering feature from business documentation
  const createEngineeringFeature = () => {
    if (feature.trim()) {
      setEngineeringFeature(`Engineering feature for: ${feature}`);
    }
  };

  return (
    <div className="container">
      <h1>Feature Splitter</h1>
      <section className="feature-section">
        <h2>Business Feature</h2>
        <textarea
          value={feature}
          onChange={e => setFeature(e.target.value)}
          placeholder="Describe the business feature..."
        />
        <button onClick={createEngineeringFeature}>Create Engineering Feature</button>
        <select value={technique} onChange={e => setTechnique(e.target.value)} style={{marginLeft: '8px'}}>
          <option value="workflow">Workflow Steps</option>
          <option value="businessRules">Business Rules Variations</option>
          <option value="dataVariations">Data Variations</option>
          <option value="userRoles">User Roles</option>
          <option value="crud">Operations (CRUD)</option>
          <option value="happyEdge">Happy Path & Edge Cases</option>
          <option value="performance">Performance (Simple vs. Complex)</option>
          <option value="interfaces">Interfaces</option>
          <option value="deferPerformance">Defer Performance Improvements</option>
        </select>
        <button onClick={splitFeatureIntoStories} style={{marginLeft: '8px'}}>Split Feature into User Stories</button>
        {engineeringFeature && (
          <div className="engineering-feature">
            <h3>Engineering Feature</h3>
            <p>{engineeringFeature}</p>
          </div>
        )}
      </section>

      <section className="user-story-section">
        <h2>User Stories</h2>
        <div className="add-story">
          <input
            type="text"
            value={storyInput}
            onChange={e => setStoryInput(e.target.value)}
            placeholder="Add a user story..."
          />
          <button onClick={addUserStory}>Add Story</button>
        </div>
        <ul>
          {userStories.map((story, idx) => (
            <li key={idx}>
              <div className="story-block">
                <span>{story}</span>
                <AcceptanceCriteria
                  criteria={acceptanceCriteria[idx] || []}
                  onAdd={criteria => addCriteria(idx, criteria)}
                />
              </div>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}

function AcceptanceCriteria({ criteria, onAdd }) {
  const [input, setInput] = useState('');
  return (
    <div className="criteria-block">
      <h4>Acceptance Criteria Ideas</h4>
      <ul>
        {criteria.map((c, i) => (
          <li key={i}>{c}</li>
        ))}
      </ul>
      <input
        type="text"
        value={input}
        onChange={e => setInput(e.target.value)}
        placeholder="Add acceptance criteria..."
      />
      <button onClick={() => {
        if (input.trim()) {
          onAdd(input);
          setInput('');
        }
      }}>Add Criteria</button>
    </div>
  );
}

export default App;