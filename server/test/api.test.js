import { test, before, after } from 'node:test';
import assert from 'node:assert/strict';
import mongoose from 'mongoose';
import request from 'supertest';
import app from '../src/app.js';

const url = '/api/applications';
const uri = process.env.TEST_MONGO_URI ?? 'mongodb://127.0.0.1:27017/jobtrail_test';

before(async () => {
  await mongoose.connect(uri);
  await mongoose.connection.dropDatabase();
});
after(() => mongoose.disconnect());

test('create, filter, search, update and delete', async () => {
  const { body } = await request(app).post(url).send({ company: 'Acme (India)', role: 'Developer' }).expect(201);
  assert.equal(body.status, 'Applied');
  const found = await request(app).get(url).query({ search: '(india', status: 'Applied' }).expect(200);
  assert.equal(found.body.length, 1);
  const patched = await request(app).patch(`${url}/${body._id}`).send({ status: 'Offer' }).expect(200);
  assert.equal(patched.body.status, 'Offer');
  await request(app).delete(`${url}/${body._id}`).expect(204);
  await request(app).delete(`${url}/${body._id}`).expect(404);
});

test('rejects bad input', async () => {
  await request(app).post(url).send({ company: '  ' }).expect(400);
  await request(app).post(url).send({ company: 'A', role: 'B', status: 'Nope' }).expect(400);
  await request(app).patch(`${url}/abc`).send({}).expect(400);
  await request(app).post(url).set('Content-Type', 'application/json').send('{bad').expect(400);
});
