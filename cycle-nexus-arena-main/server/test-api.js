const axios = require("axios");

const BASE_URL = "http://localhost:5001/api";

async function testAPI() {
  console.log("🧪 Testing Cycle Nexus Arena API Endpoints\n");

  const tests = [
    {
      name: "Health Check",
      method: "GET",
      url: `${BASE_URL}/health`,
    },
    {
      name: "Get All Builds",
      method: "GET",
      url: `${BASE_URL}/builds`,
    },
    {
      name: "Get Leaderboard",
      method: "GET",
      url: `${BASE_URL}/leaderboard`,
    },
    {
      name: "Get All Badges",
      method: "GET",
      url: `${BASE_URL}/badges`,
    },
    {
      name: "Get All Challenges",
      method: "GET",
      url: `${BASE_URL}/challenges`,
    },
    {
      name: "Get Active Challenges",
      method: "GET",
      url: `${BASE_URL}/challenges/active`,
    },
    {
      name: "Get Upcoming Challenges",
      method: "GET",
      url: `${BASE_URL}/challenges/upcoming`,
    },
  ];

  let passed = 0;
  let failed = 0;

  for (const test of tests) {
    try {
      const response = await axios({
        method: test.method,
        url: test.url,
        timeout: 5000,
      });

      if (response.status === 200 && response.data.success) {
        console.log(`✅ ${test.name} - PASSED`);
        passed++;
      } else {
        console.log(`❌ ${test.name} - FAILED (Status: ${response.status})`);
        failed++;
      }
    } catch (error) {
      console.log(`❌ ${test.name} - FAILED (${error.message})`);
      failed++;
    }
  }

  console.log(`\n📊 Test Results:`);
  console.log(`✅ Passed: ${passed}`);
  console.log(`❌ Failed: ${failed}`);
  console.log(
    `📈 Success Rate: ${((passed / (passed + failed)) * 100).toFixed(1)}%`
  );

  if (failed === 0) {
    console.log("\n🎉 All API endpoints are working correctly!");
    console.log("🔗 MongoDB connection is established");
    console.log("🚀 REST API is fully functional");
  }
}

testAPI().catch(console.error);
