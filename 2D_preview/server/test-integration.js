const axios = require("axios");

const BASE_URL = "http://localhost:5001/api";

// Test user data
const testUser = {
  username: "testuser123",
  email: "test@example.com",
  password: "password123",
  firstName: "Test",
  lastName: "User",
};

async function testUserRegistration() {
  try {
    console.log("🧪 Testing User Registration...");

    const response = await axios.post(`${BASE_URL}/auth/register`, testUser);

    if (response.data.success) {
      console.log("✅ User Registration SUCCESS");
      console.log("   User ID:", response.data.data.user.id);
      console.log("   Username:", response.data.data.user.username);
      console.log("   Token received:", !!response.data.data.token);
      return response.data.data;
    }
  } catch (error) {
    if (error.response?.data?.error?.code === "USER_EXISTS") {
      console.log("⚠️  User already exists, trying login instead...");
      return await testUserLogin();
    } else {
      console.error(
        "❌ Registration failed:",
        error.response?.data || error.message
      );
      return null;
    }
  }
}

async function testUserLogin() {
  try {
    console.log("🧪 Testing User Login...");

    const response = await axios.post(`${BASE_URL}/auth/login`, {
      email: testUser.email,
      password: testUser.password,
    });

    if (response.data.success) {
      console.log("✅ User Login SUCCESS");
      console.log("   User ID:", response.data.data.user.id);
      console.log("   Username:", response.data.data.user.username);
      console.log("   Token received:", !!response.data.data.token);
      return response.data.data;
    }
  } catch (error) {
    console.error("❌ Login failed:", error.response?.data || error.message);
    return null;
  }
}

async function testSubscription(userId) {
  try {
    console.log("🧪 Testing Subscription Purchase...");

    // First get available plans
    const plansResponse = await axios.get(`${BASE_URL}/subscriptions/plans`);
    const basicPlan = plansResponse.data.data.find(
      (plan) => plan.name === "basic"
    );

    if (!basicPlan) {
      console.error("❌ Basic plan not found");
      return;
    }

    // Subscribe to basic plan
    const subscribeResponse = await axios.post(
      `${BASE_URL}/subscriptions/subscribe`,
      {
        userId: userId,
        planId: basicPlan._id,
        billingCycle: "monthly",
        paymentMethod: "credit_card",
      }
    );

    if (subscribeResponse.data.success) {
      console.log("✅ Subscription Purchase SUCCESS");
      console.log("   Plan:", basicPlan.displayName);
      console.log(
        "   Amount:",
        subscribeResponse.data.data.subscription.amount
      );
      console.log(
        "   Status:",
        subscribeResponse.data.data.subscription.status
      );
    }
  } catch (error) {
    console.error(
      "❌ Subscription failed:",
      error.response?.data || error.message
    );
  }
}

async function testChallengeJoin(userId) {
  try {
    console.log("🧪 Testing Challenge Join...");

    // Get available challenges
    const challengesResponse = await axios.get(`${BASE_URL}/challenges`);
    const challenge = challengesResponse.data.data[0];

    if (!challenge) {
      console.error("❌ No challenges found");
      return;
    }

    // Join the first challenge
    const joinResponse = await axios.post(
      `${BASE_URL}/challenges/${challenge._id}/join`,
      {
        userId: userId,
      }
    );

    if (joinResponse.data.success) {
      console.log("✅ Challenge Join SUCCESS");
      console.log("   Challenge:", challenge.title);
      console.log("   Difficulty:", challenge.difficulty);
      console.log(
        "   Participants:",
        joinResponse.data.data.challenge.participants.length
      );
    }
  } catch (error) {
    if (error.response?.data?.error?.code === "ALREADY_JOINED") {
      console.log("⚠️  User already joined this challenge");
    } else {
      console.error(
        "❌ Challenge join failed:",
        error.response?.data || error.message
      );
    }
  }
}

async function testBuildCreation(userId, token) {
  try {
    console.log("🧪 Testing Build Creation...");

    const buildData = {
      name: "Test Speed Build",
      parts: [
        {
          part: {
            _id: "test-frame-1",
            name: "Carbon Speed Frame",
            category: "frames",
            imageUrl: "/images/parts/frames/speed-frame.png",
            price: 299.99,
            weight: 1.2,
          },
          position: { x: 100, y: 100 },
          zIndex: 1,
          scale: 1,
          rotation: 0,
        },
      ],
      stats: {
        totalParts: 1,
        totalPrice: 299.99,
        totalWeight: 1.2,
        buildProgress: 20,
      },
    };

    const response = await axios.post(`${BASE_URL}/builds`, buildData, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    if (response.data.success) {
      console.log("✅ Build Creation SUCCESS");
      console.log("   Build ID:", response.data.data._id);
      console.log("   Build Name:", response.data.data.name);
      console.log("   Parts Count:", response.data.data.parts.length);
    }
  } catch (error) {
    console.error(
      "❌ Build creation failed:",
      error.response?.data || error.message
    );
  }
}

async function runAllTests() {
  console.log("🚀 Starting MongoDB Integration Tests...\n");

  // Test 1: User Registration/Login
  const userData = await testUserRegistration();
  if (!userData) {
    console.log("❌ Cannot continue tests without user data");
    return;
  }

  console.log("");

  // Test 2: Subscription
  await testSubscription(userData.user.id);
  console.log("");

  // Test 3: Challenge Join
  await testChallengeJoin(userData.user.id);
  console.log("");

  // Test 4: Build Creation
  await testBuildCreation(userData.user.id, userData.token);
  console.log("");

  console.log("🎉 All tests completed!");
  console.log("\n📊 Check your MongoDB database to see the saved data:");
  console.log("   - Users collection: User account and profile");
  console.log("   - UserSubscriptions collection: Subscription details");
  console.log("   - Challenges collection: Updated participant list");
  console.log("   - Builds collection: Created bike build");
  console.log("   - UserActivities collection: All logged actions");
}

// Run tests
runAllTests().catch(console.error);
