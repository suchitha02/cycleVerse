import axios from "axios";

const API_BASE = "http://localhost:5001/api";
const FRONTEND_BASE = "http://localhost:8080";

async function testIntegration() {
  console.log("🧪 Testing Full Stack Integration\n");

  const tests = [
    {
      name: "Backend Health Check",
      test: async () => {
        const response = await axios.get(`${API_BASE}/health`);
        return response.data.success && response.data.database === "connected";
      },
    },
    {
      name: "Frontend Accessibility",
      test: async () => {
        const response = await axios.get(FRONTEND_BASE);
        return response.status === 200;
      },
    },
    {
      name: "API - Get Builds",
      test: async () => {
        const response = await axios.get(`${API_BASE}/builds`);
        return (
          response.data.success && Array.isArray(response.data.data.builds)
        );
      },
    },
    {
      name: "API - Get Challenges",
      test: async () => {
        const response = await axios.get(`${API_BASE}/challenges`);
        return (
          response.data.success && Array.isArray(response.data.data.challenges)
        );
      },
    },
    {
      name: "API - Get Badges",
      test: async () => {
        const response = await axios.get(`${API_BASE}/badges`);
        return (
          response.data.success && Array.isArray(response.data.data.badges)
        );
      },
    },
    {
      name: "API - Get Leaderboard",
      test: async () => {
        const response = await axios.get(`${API_BASE}/leaderboard`);
        return (
          response.data.success && Array.isArray(response.data.data.leaderboard)
        );
      },
    },
    {
      name: "CORS Configuration",
      test: async () => {
        const response = await axios.get(`${API_BASE}/health`, {
          headers: {
            Origin: "http://localhost:8080",
          },
        });
        return response.status === 200;
      },
    },
  ];

  let passed = 0;
  let failed = 0;

  for (const test of tests) {
    try {
      const result = await test.test();
      if (result) {
        console.log(`✅ ${test.name} - PASSED`);
        passed++;
      } else {
        console.log(`❌ ${test.name} - FAILED (Test returned false)`);
        failed++;
      }
    } catch (error) {
      console.log(`❌ ${test.name} - FAILED (${error.message})`);
      failed++;
    }
  }

  console.log(`\n📊 Integration Test Results:`);
  console.log(`✅ Passed: ${passed}`);
  console.log(`❌ Failed: ${failed}`);
  console.log(
    `📈 Success Rate: ${((passed / (passed + failed)) * 100).toFixed(1)}%`
  );

  if (failed === 0) {
    console.log("\n🎉 Full Stack Integration Complete!");
    console.log("🔗 Frontend: http://localhost:8080");
    console.log("🔗 Backend API: http://localhost:5001/api");
    console.log("🔗 Database: MongoDB connected");
    console.log("\n✨ All systems operational!");
  } else {
    console.log("\n⚠️  Some tests failed. Check the logs above.");
  }
}

testIntegration().catch(console.error);
