import fetch from 'node-fetch';

async function test() {
  const email = `bob${Date.now()}@bob.com`;
  const res = await fetch('http://localhost:5000/api/auth/signup', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ name: "Bob", email, password: "password" })
  });
  console.log(res.status, await res.text());
}
test();
