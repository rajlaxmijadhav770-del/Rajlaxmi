import http from 'http';

const API_BASE = 'http://localhost:5000/api';

async function request(method, path, body = null, token = null) {
  return new Promise((resolve, reject) => {
    const url = new URL(API_BASE + path);
    const options = {
      method,
      hostname: url.hostname,
      port: url.port,
      path: url.pathname + url.search,
      headers: {}
    };
    if (body) {
      options.headers['Content-Type'] = 'application/json';
    }
    if (token) {
      options.headers['Authorization'] = `Bearer ${token}`;
    }

    const req = http.request(options, (res) => {
      let data = '';
      res.on('data', chunk => data += chunk);
      res.on('end', () => {
        try {
          resolve({ status: res.statusCode, body: data ? JSON.parse(data) : {} });
        } catch(e) {
          resolve({ status: res.statusCode, body: data });
        }
      });
    });

    req.on('error', reject);
    if (body) req.write(JSON.stringify(body));
    req.end();
  });
}

function assert(condition, message) {
  if (!condition) {
    console.error("❌ FAILED: " + message);
    process.exit(1);
  }
}

async function runTests() {
  console.log("=== Starting 17 Tests ===");
  const email = `automated${Date.now()}@test.com`;
  const password = "securepassword";
  let token = null;
  let quoteItemIdToFav = null;
  let sessionIdTarget = null;

  // 1
  let res = await request('POST', '/auth/signup', { name: "Bot", email, password });
  console.log(`1. POST /signup (Expect 201): ${res.status}`);
  assert(res.status === 201, "Signup should return 201");

  // 2
  res = await request('POST', '/auth/signup', { name: "Bot", email, password });
  console.log(`2. POST /signup duplicate (Expect 409): ${res.status}`);
  assert(res.status === 409, "Duplicate signup should return 409");

  // 3
  res = await request('POST', '/auth/login', { email, password });
  console.log(`3. POST /login valid (Expect 200): ${res.status}`);
  assert(res.status === 200, "Valid login should return 200");
  token = res.body.data.token;

  // 4
  res = await request('POST', '/auth/login', { email, password: "wrong_password" });
  console.log(`4. POST /login invalid (Expect 401): ${res.status}`);
  assert(res.status === 401, "Invalid login should return 401");

  // 5
  res = await request('GET', '/auth/me', null, token);
  console.log(`5. GET /me with token (Expect 200): ${res.status}`);
  assert(res.status === 200, "Me should return 200 with token");

  // 6
  res = await request('GET', '/auth/me');
  console.log(`6. GET /me no token (Expect 401): ${res.status}`);
  assert(res.status === 401, "Me should return 401 without token");

  // 7
  res = await request('POST', '/generate', { inputText: "   ", languages: ["en"] }, token);
  console.log(`7. POST /generate empty (Expect 400): ${res.status}`);
  assert(res.status === 400, "Generate empty should return 400");

  // 8
  res = await request('POST', '/generate', { inputText: "Peaceful", languages: ["en"] });
  console.log(`8. POST /generate no token (Expect 401): ${res.status}`);
  assert(res.status === 401, "Generate no token should return 401");

  // 9
  res = await request('POST', '/generate', { inputText: "I feel very creative today.", languages: ["en", "hi"] }, token);
  console.log(`9. POST /generate valid (Expect 200): ${res.status}`);
  assert(res.status === 200, "Generate valid should return 200. " + JSON.stringify(res.body));
  assert(res.body.data.quotes.length === 5, "Should return 5 quotes exactly");
  
  const qItem = res.body.data.quotes[0];
  assert(!!qItem.quoteItemIds && !!qItem.quoteItemIds.en, "Must include quoteItemIds map");
  
  quoteItemIdToFav = qItem.quoteItemIds.en;
  sessionIdTarget = res.body.data.sessionId;

  // Generate second user for 403 checks
  let email2 = `thief${Date.now()}@test.com`;
  await request('POST', '/auth/signup', { name: "Thief", email: email2, password });
  let login2 = await request('POST', '/auth/login', { email: email2, password });
  let token2 = login2.body.data.token;

  // 10
  res = await request('GET', '/history', null, token);
  console.log(`10. GET /history list (Expect 200): ${res.status}`);
  assert(res.status === 200 && res.body.data.length > 0, "History must return session list");

  // 11
  res = await request('GET', `/history/${sessionIdTarget}`, null, token);
  console.log(`11. GET /history/:id (Expect 200): ${res.status}`);
  assert(res.status === 200 && res.body.data.id === sessionIdTarget, "Select exact session");

  // 12
  res = await request('GET', `/history/${sessionIdTarget}`, null, token2);
  console.log(`12. GET /history/:id wrong user (Expect 403): ${res.status}`);
  assert(res.status === 403, "Foreign session fetch should return 403");

  // 13
  res = await request('POST', '/favorites', { quoteItemId: quoteItemIdToFav }, token);
  console.log(`13. POST /favorites valid id (Expect 200): ${res.status}`);
  assert(res.status === 200 && res.body.data.isFavorite === true, "Must flag item as favorite");

  // 14
  res = await request('GET', '/favorites', null, token);
  console.log(`14. GET /favorites (Expect 200): ${res.status}`);
  assert(res.status === 200 && res.body.data.length > 0, "Favorites must list only favorites");

  // 15
  res = await request('DELETE', `/favorites/${quoteItemIdToFav}`, null, token);
  console.log(`15. DELETE /favorites/:id (Expect 200): ${res.status}`);
  assert(res.status === 200 && res.body.data.isFavorite === false, "Must unflag item favorite");

  // 16
  res = await request('DELETE', `/history/${sessionIdTarget}`, null, token2);
  console.log(`16. DELETE /history/:id wrong user (Expect 403): ${res.status}`);
  assert(res.status === 403, "Foreign session fetch should return 403");

  // 17
  res = await request('DELETE', `/history/${sessionIdTarget}`, null, token);
  console.log(`17. DELETE /history/:id valid user (Expect 200): ${res.status}`);
  assert(res.status === 200, "Session delete should clear all dependencies");

  console.log("✅ ALL 17 TESTS PASSED SUCCESSFULLY ✅");
}

runTests().catch(console.error);
