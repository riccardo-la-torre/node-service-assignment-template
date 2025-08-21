import request from 'supertest';
import { app } from '../server';

describe('server', () => {
  it('Should be healthy', async () => {
    const response = await request(app)
      .get('/healthcheck')
      .set('Accept', 'application/json');
    expect(response.status).toEqual(200);
    expect(response.headers['content-type']).toMatch(/json/);
    expect(response.body.status).toEqual('ok');
  });
});
