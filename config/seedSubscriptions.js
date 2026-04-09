const Subscription = require("../models/Subscription");

const PLANS = [
  {
    name: "Free",
    billingCycle: "monthly",
    price: 0,
    maxProjects: 1,
    maxTasks: 25,
    maxStaff: 3,
    maxDocuments: 10,
    isActive: true
  },
  {
    name: "Quarterly",
    billingCycle: "quarterly",
    price: 50,
    maxProjects: -1,   // unlimited
    maxTasks: 300,
    maxStaff: 20,
    maxDocuments: -1,
    isActive: true
  },
  {
    name: "Yearly",
    billingCycle: "yearly",
    price: 100,
    maxProjects: -1,
    maxTasks: -1,
    maxStaff: -1,
    maxDocuments: -1,
    isActive: true
  }
];

async function seedSubscriptions() {
  for (const plan of PLANS) {
    const exists = await Subscription.findOne({ billingCycle: plan.billingCycle });
    if (!exists) {
      await Subscription.create(plan);
      console.log(`✅ Subscription plan "${plan.name}" seeded.`);
    }
  }
}

module.exports = seedSubscriptions;
