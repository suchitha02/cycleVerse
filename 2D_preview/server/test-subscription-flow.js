const axios = require("axios");

const API_BASE_URL = "http://localhost:5001/api";

async function testSubscriptionFlow() {
  try {
    console.log("🧪 Testing Complete Subscription Flow...\n");

    // Step 1: Create a new user
    console.log("1️⃣ Creating new user...");
    const newUser = {
      username: "subscriptiontest",
      email: "subtest@example.com",
      password: "password123",
      firstName: "Sub",
      lastName: "Test",
    };

    const registerRes = await axios.post(
      `${API_BASE_URL}/auth/register`,
      newUser
    );
    console.log("✅ User created:", registerRes.data.data.user.username);
    console.log("   User ID:", registerRes.data.data.user.id);

    const userId = registerRes.data.data.user.id;
    const token = registerRes.data.data.token;

    // Step 2: Get subscription plans
    console.log("\n2️⃣ Getting subscription plans...");
    const plansRes = await axios.get(`${API_BASE_URL}/subscriptions/plans`);
    const plans = plansRes.data.data;
    console.log("✅ Plans loaded:", plans.map((p) => p.displayName).join(", "));

    // Step 3: Subscribe to Basic Pro
    const basicPlan = plans.find((p) => p.name === "basic");
    console.log("\n3️⃣ Subscribing to Basic Pro...");
    console.log("   Plan ID:", basicPlan._id);
    console.log("   User ID:", userId);

    const subscriptionData = {
      userId: userId,
      planId: basicPlan._id,
      billingCycle: "monthly",
      paymentMethod: "credit_card",
    };

    const subRes = await axios.post(
      `${API_BASE_URL}/subscriptions/subscribe`,
      subscriptionData
    );
    console.log("✅ Subscription created successfully!");
    console.log("   Status:", subRes.data.data.subscription.status);
    console.log("   Amount:", subRes.data.data.subscription.amount);
    console.log(
      "   Transaction ID:",
      subRes.data.data.subscription.transactionId
    );

    // Step 4: Verify subscription in database
    console.log("\n4️⃣ Verifying subscription...");
    const userSubRes = await axios.get(
      `${API_BASE_URL}/subscriptions/user/${userId}`
    );

    if (userSubRes.data.data) {
      console.log("✅ Subscription verified in database!");
      console.log("   Plan:", userSubRes.data.data.plan.displayName);
      console.log("   Status:", userSubRes.data.data.status);
      console.log("   End Date:", userSubRes.data.data.endDate);
    } else {
      console.log("❌ No subscription found for user");
    }

    console.log("\n🎉 Subscription flow test completed successfully!");
  } catch (error) {
    console.error("❌ Test failed:", error.response?.data || error.message);
  }
}

testSubscriptionFlow();
