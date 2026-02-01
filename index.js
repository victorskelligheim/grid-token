const express = require('express');
const cors = require('cors');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

// Basic health check endpoint
app.get('/health', (req, res) => {
  res.json({ status: 'OK', timestamp: new Date().toISOString() });
});

// Agent discovery endpoint
app.get('/api/v1/agents/discover', (req, res) => {
  // Placeholder for agent discovery logic
  res.json({ 
    message: 'Agent discovery endpoint', 
    availableAgents: [] 
  });
});

// Agent registration endpoint
app.post('/api/v1/agents/register', (req, res) => {
  // Placeholder for agent registration logic
  const { agentId, capabilities, endpoint } = req.body;
  
  if (!agentId || !capabilities || !endpoint) {
    return res.status(400).json({ 
      error: 'Missing required fields: agentId, capabilities, endpoint' 
    });
  }
  
  res.json({ 
    success: true, 
    message: 'Agent registered successfully',
    agentId
  });
});

// Service marketplace endpoint
app.get('/api/v1/services/marketplace', (req, res) => {
  // Placeholder for service marketplace logic
  res.json({ 
    message: 'Service marketplace endpoint', 
    availableServices: [] 
  });
});

app.listen(PORT, () => {
  console.log(`AgentGrid server running on port ${PORT}`);
});