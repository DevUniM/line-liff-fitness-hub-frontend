import React, { useState, useEffect }s from 'react';
import axios from 'axios';

const WorkoutTemplates = () => {
  const [templates, setTemplates] = useState([]);
  const [selectedTemplate, setSelectedTemplate] = useState(null);

  useEffect(() => {
    // Simulate fetching templates from backend
    const fetchTemplates = async () => {
      try {
        const response = await axios.get('https://xlhyimcdlkqp.manus.space/api/workout-templates');
        setTemplates(response.data);
      } catch (error) {
        console.error('Error fetching workout templates:', error);
      }
    };
    fetchTemplates();
  }, []);

  const handleSelectTemplate = (template) => {
    setSelectedTemplate(template);
    // Logic to add template to user's plan would go here
    alert(`Template '${template.name}' selected!`);
  };

  return (
    <div className="workout-templates-container">
      <h2>Workout Templates</h2>
      {templates.length === 0 ? (
        <p>No templates available.</p>
      ) : (
        <div className="template-list">
          {templates.map((template) => (
            <div key={template.id} className="template-card">
              <h3>{template.name}</h3>
              <p>{template.description}</p>
              <p>Duration: {template.duration} mins</p>
              <button onClick={() => handleSelectTemplate(template)}>
                Select
              </button>
            </div>
          ))}
        </div>
      )}

      {selectedTemplate && (
        <div className="selected-template-details">
          <h3>{selectedTemplate.name} Details</h3>
          <ul>
            {selectedTemplate.exercises.map((exercise, index) => (
              <li key={index}>{exercise.name} ({exercise.sets} sets of {exercise.reps} reps)</li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
};

export default WorkoutTemplates;


