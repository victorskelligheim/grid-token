// Basic tests for AgentGrid API
const request = require('supertest');
const app = require('../index');

describe('AgentGrid API', () => {
  describe('GET /health', () => {
    it('should return health status', async () => {
      const response = await request(app).get('/health');
      
      expect(response.status).toBe(200);
      expect(response.body).toHaveProperty('status');
      expect(response.body.status).toBe('OK');
    });
  });

  describe('GET /api/v1/agents/discover', () => {
    it('should return available agents', async () => {
      const response = await request(app).get('/api/v1/agents/discover');
      
      expect(response.status).toBe(200);
      expect(response.body).toHaveProperty('message');
      expect(response.body.message).toBe('Agent discovery endpoint');
    });
  });

  describe('POST /api/v1/agents/register', () => {
    it('should register an agent successfully', async () => {
      const agentData = {
        agentId: 'test-agent-123',
        capabilities: ['data-processing', 'analysis'],
        endpoint: 'https://test-agent.example.com/api'
      };
      
      const response = await request(app)
        .post('/api/v1/agents/register')
        .send(agentData);
      
      expect(response.status).toBe(200);
      expect(response.body).toHaveProperty('success');
      expect(response.body.success).toBe(true);
    });

    it('should return error for incomplete agent data', async () => {
      const incompleteData = {
        agentId: 'test-agent-123'
        // Missing capabilities and endpoint
      };
      
      const response = await request(app)
        .post('/api/v1/agents/register')
        .send(incompleteData);
      
      expect(response.status).toBe(400);
      expect(response.body).toHaveProperty('error');
    });
  });
});