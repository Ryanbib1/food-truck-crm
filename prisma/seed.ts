const { PrismaClient } = require('../prisma-generated/client');

const prisma = new PrismaClient();
const MODEL_NAMES = ["account_user", "customer", "sale_order", "sale_order_item", "menu_item", "loyalty_programme", "loyalty_ledger"];
const modelIdMap = {
  "account_user": new Map(),
  "customer": new Map(),
  "sale_order": new Map(),
  "sale_order_item": new Map(),
  "menu_item": new Map(),
  "loyalty_programme": new Map(),
  "loyalty_ledger": new Map()
};

// === Seed Functions Start ===
async function seedaccount_user(prisma: any, modelIdMap: any): Promise<void> {
  const baseDate = new Date();
  const addDays = (d: Date, n: number) => new Date(d.getTime() + n * 86400000);

  const account_userData = [
    {
      account: "john.doe",
      password: "8d969eef6ecad3c29a3a629280e686cf0c3f5d5a86aff3ca12020c923adc6c92",
      email: "john.doe@potato.co.uk",
      role: "STAFF",
      displayName: "John Doe",
      phone: "07700900111",
      isActive: true,
      timeAnchor: -25,
      updateAnchor: -5
    },
    {
      account: "sarah.smith",
      password: "8d969eef6ecad3c29a3a629280e686cf0c3f5d5a86aff3ca12020c923adc6c92",
      email: "sarah.smith@potato.co.uk",
      role: "STAFF",
      displayName: "Sarah Smith",
      phone: "07700900222",
      isActive: true,
      timeAnchor: -15,
      updateAnchor: -2
    },
    {
      account: "michael.jones",
      password: "8d969eef6ecad3c29a3a629280e686cf0c3f5d5a86aff3ca12020c923adc6c92",
      email: "michael.jones@potato.co.uk",
      role: "STAFF",
      displayName: "Michael Jones",
      phone: "07700900333",
      isActive: true,
      timeAnchor: -5,
      updateAnchor: -1
    },
    {
      account: "emily.brown",
      password: "8d969eef6ecad3c29a3a629280e686cf0c3f5d5a86aff3ca12020c923adc6c92",
      email: "emily.brown@potato.co.uk",
      role: "STAFF",
      displayName: "Emily Brown",
      phone: "07700900444",
      isActive: true,
      timeAnchor: -40,
      updateAnchor: -20
    },
    {
      account: "david.wilson",
      password: "8d969eef6ecad3c29a3a629280e686cf0c3f5d5a86aff3ca12020c923adc6c92",
      email: "david.wilson@potato.co.uk",
      role: "ADMIN",
      displayName: "David Wilson",
      phone: "07700900555",
      isActive: true,
      timeAnchor: -60,
      updateAnchor: -10
    }
  ];

  modelIdMap["account_user"] = new Map<number, string>();

  for (let i = 0; i < account_userData.length; i++) {
    const data = account_userData[i];
    const createdAt = addDays(baseDate, data.timeAnchor);
    const updatedAt = addDays(baseDate, data.updateAnchor);

    const record = await prisma.account_user.create({
      data: {
        account: data.account,
        password: data.password,
        email: data.email,
        role: data.role as any,
        displayName: data.displayName,
        phone: data.phone,
        isActive: data.isActive,
        createdAt: createdAt,
        updatedAt: updatedAt
      }
    });

    modelIdMap["account_user"].set(i, record.id);
  }
}
async function seedcustomer(prisma: any, modelIdMap: any): Promise<void> {
  const baseDate = new Date();
  const addDays = (d: Date, n: number) => new Date(d.getTime() + n * 86400000);

  const customerData = [
    {
      name: "Oliver Smith",
      phone: "07700900001",
      email: "oliver.smith@example.co.uk",
      dietaryNotesText: "The customer is severely allergic to peanuts and prefers their jacket potatoes plain without extra seasoning or salt. A regular visitor on weekends.",
      dietaryTags: ["NUT_FREE", "NO_SALT"],
      paymentPreference: "CASH",
      loyaltyPoints: 120,
      visitCount: 6,
      createAnchor: -3,
      updateAnchor: -1,
      visitAnchor: -2
    },
    {
      name: "Amelia Davies",
      phone: "07700900002",
      email: "amelia.d@example.co.uk",
      dietaryNotesText: "Strictly follows a dairy-free diet. Always asks for olive oil instead of butter on her jacket potato. Sometimes adds extra beans.",
      dietaryTags: ["DAIRY_FREE", "VEGAN_OPTIONS"],
      paymentPreference: "CASH",
      loyaltyPoints: 45,
      visitCount: 3,
      createAnchor: -5,
      updateAnchor: -2,
      visitAnchor: -4
    },
    {
      name: "George Taylor",
      phone: "07700900003",
      email: "gtaylor_88@example.co.uk",
      dietaryNotesText: "Prefers very clean ingredients with no processed meats. Usually goes for tuna or plain cheese. Often brings his family along for lunch.",
      dietaryTags: ["CLEAN_INGREDIENTS_ONLY", "PESCATARIAN"],
      paymentPreference: "CASH",
      loyaltyPoints: 210,
      visitCount: 15,
      createAnchor: -6,
      updateAnchor: -3,
      visitAnchor: -5
    },
    {
      name: "Isla Brown",
      phone: "07700900004",
      email: "isla.brown.91@example.co.uk",
      dietaryNotesText: "Always requests extra butter and extra cheese. Not worried about calories, just wants maximum flavour on the jacket potato.",
      dietaryTags: ["EXTRA_BUTTER", "EXTRA_CHEESE"],
      paymentPreference: "CASH",
      loyaltyPoints: 80,
      visitCount: 4,
      createAnchor: -15,
      updateAnchor: -5,
      visitAnchor: -6
    },
    {
      name: "Harry Wilson",
      phone: "07700900005",
      email: "hwilson_foodie@example.co.uk",
      dietaryNotesText: "Has a mild gluten intolerance, so ensures that all toppings and sauces are completely gluten-free. Asks staff to check labels.",
      dietaryTags: ["GLUTEN_FREE"],
      paymentPreference: "CASH",
      loyaltyPoints: 300,
      visitCount: 22,
      createAnchor: -20,
      updateAnchor: -8,
      visitAnchor: -10
    },
    {
      name: "Ava Evans",
      phone: "07700900006",
      email: "ava.evans.design@example.co.uk",
      dietaryNotesText: "Prefers plant-based options only. No butter, no cheese, loves the vegan chilli and guacamole on her jacket potato.",
      dietaryTags: ["VEGAN", "PLANT_BASED"],
      paymentPreference: "CREDIT_CARD",
      loyaltyPoints: 15,
      visitCount: 1,
      createAnchor: -25,
      updateAnchor: -12,
      visitAnchor: -14
    },
    {
      name: "Noah Thomas",
      phone: "07700900007",
      email: "nthomas.office@example.co.uk",
      dietaryNotesText: "Loves spicy food. Always asks for extra jalapeños and hot sauce on his potato. Usually orders during the weekday lunch rush.",
      dietaryTags: ["SPICY_LOVER"],
      paymentPreference: "CREDIT_CARD",
      loyaltyPoints: 95,
      visitCount: 5,
      createAnchor: -28,
      updateAnchor: -15,
      visitAnchor: -20
    },
    {
      name: "Mia Roberts",
      phone: "07700900008",
      email: "mia.roberts@example.co.uk",
      dietaryNotesText: "Avoids all forms of garlic and onion due to an intolerance. Requires the staff to be careful about cross-contamination with sauces.",
      dietaryTags: ["ALLIUM_FREE"],
      paymentPreference: "CREDIT_CARD",
      loyaltyPoints: 60,
      visitCount: 2,
      createAnchor: -45,
      updateAnchor: -20,
      visitAnchor: -25
    },
    {
      name: "Oscar Johnson",
      phone: "07700900009",
      email: "oscar.j.marketing@example.co.uk",
      dietaryNotesText: "Prefers a high-protein meal after the gym. Usually orders chicken and cottage cheese on his potato. A very loyal returning customer.",
      dietaryTags: ["HIGH_PROTEIN", "GYM_GOER"],
      paymentPreference: "CREDIT_CARD",
      loyaltyPoints: 400,
      visitCount: 30,
      createAnchor: -50,
      updateAnchor: -35,
      visitAnchor: -40
    },
    {
      name: "Sophia Wright",
      phone: "07700900010",
      email: "sophia.w@example.co.uk",
      dietaryNotesText: "Has a sweet tooth but loves a savoury jacket potato first. Always asks for minimal salt and a side salad if available.",
      dietaryTags: ["LOW_SALT", "HEALTH_CONSCIOUS"],
      paymentPreference: "ZELLE",
      loyaltyPoints: 0,
      visitCount: 0,
      createAnchor: -60,
      updateAnchor: -40,
      visitAnchor: -45
    },
    {
      name: "William Walker",
      phone: "07700900011",
      email: "wwalker1980@example.co.uk",
      dietaryNotesText: "Absolutely loves traditional British toppings. Baked beans and cheddar cheese is the only combination he ever orders. Very polite gentleman.",
      dietaryTags: ["TRADITIONAL", "BEANS_AND_CHEESE"],
      paymentPreference: "ZELLE",
      loyaltyPoints: 50,
      visitCount: 4,
      createAnchor: -70,
      updateAnchor: -45,
      visitAnchor: -50
    },
    {
      name: "Grace Robinson",
      phone: "07700900012",
      email: "g.robinson@example.co.uk",
      dietaryNotesText: "Customer has a strict Halal diet. Only consumes vegetarian toppings from our menu to ensure dietary compliance. Loves the coleslaw.",
      dietaryTags: ["HALAL_COMPLIANT", "VEGETARIAN"],
      paymentPreference: "ZELLE",
      loyaltyPoints: 110,
      visitCount: 8,
      createAnchor: -90,
      updateAnchor: -50,
      visitAnchor: -60
    }
  ];

  modelIdMap["customer"] = new Map<number, string>();

  for (let i = 0; i < customerData.length; i++) {
    const data = customerData[i];
    
    const createdAt = addDays(baseDate, data.createAnchor);
    const updatedAt = addDays(baseDate, data.updateAnchor);
    const lastVisitAt = addDays(baseDate, data.visitAnchor);

    const record = await prisma.customer.create({
      data: {
        name: data.name,
        phone: data.phone,
        email: data.email,
        dietaryNotesText: data.dietaryNotesText,
        dietaryTags: data.dietaryTags,
        paymentPreference: data.paymentPreference as any,
        loyaltyPoints: data.loyaltyPoints,
        visitCount: data.visitCount,
        lastVisitAt: lastVisitAt,
        createdAt: createdAt,
        updatedAt: updatedAt
      }
    });

    modelIdMap["customer"].set(i, record.id);
  }
}
async function seedmenu_item(prisma: any, modelIdMap: any): Promise<void> {
  const addDays = (d: Date, n: number) => new Date(d.getTime() + n * 86400000);
  const now = new Date();

  const modelData = [
    {
      name: "Classic Jacket Potato",
      category: "BASE",
      price: 5.99,
      stockState: "IN_STOCK",
      isPremiumReward: false,
      createdAtAnchor: -45,
      updatedAtAnchor: -20
    },
    {
      name: "Sweet Potato Base",
      category: "BASE",
      price: 6.49,
      stockState: "IN_STOCK",
      isPremiumReward: false,
      createdAtAnchor: -35,
      updatedAtAnchor: -15
    },
    {
      name: "Large Baked Potato",
      category: "BASE",
      price: 7.99,
      stockState: "IN_STOCK",
      isPremiumReward: false,
      createdAtAnchor: -25,
      updatedAtAnchor: -5
    },
    {
      name: "Mini Potato Bites",
      category: "BASE",
      price: 4.50,
      stockState: "OUT_OF_STOCK",
      isPremiumReward: false,
      createdAtAnchor: -10,
      updatedAtAnchor: -2
    },
    {
      name: "Cheddar Cheese",
      category: "TOPPING",
      price: 1.50,
      stockState: "IN_STOCK",
      isPremiumReward: false,
      createdAtAnchor: -40,
      updatedAtAnchor: -25
    },
    {
      name: "Baked Beans",
      category: "TOPPING",
      price: 1.20,
      stockState: "IN_STOCK",
      isPremiumReward: false,
      createdAtAnchor: -38,
      updatedAtAnchor: -20
    },
    {
      name: "Tuna Mayo",
      category: "TOPPING",
      price: 2.00,
      stockState: "IN_STOCK",
      isPremiumReward: false,
      createdAtAnchor: -30,
      updatedAtAnchor: -10
    },
    {
      name: "Spicy Beef Chilli",
      category: "TOPPING",
      price: 3.50,
      stockState: "OUT_OF_STOCK",
      isPremiumReward: true,
      createdAtAnchor: -20,
      updatedAtAnchor: -5
    },
    {
      name: "Pulled Pork",
      category: "TOPPING",
      price: 4.00,
      stockState: "OUT_OF_STOCK",
      isPremiumReward: true,
      createdAtAnchor: -15,
      updatedAtAnchor: -3
    },
    {
      name: "Sour Cream & Chives",
      category: "TOPPING",
      price: 1.00,
      stockState: "OUT_OF_STOCK",
      isPremiumReward: false,
      createdAtAnchor: -5,
      updatedAtAnchor: -1
    }
  ];

  modelIdMap["menu_item"] = new Map<number, string>();

  for (let i = 0; i < modelData.length; i++) {
    const data = modelData[i];
    const createdAnchor = addDays(now, data.createdAtAnchor);
    const updatedAnchor = addDays(now, data.updatedAtAnchor);

    const record = await prisma.menu_item.create({
      data: {
        name: data.name,
        category: data.category as any,
        price: data.price,
        stockState: data.stockState as any,
        isPremiumReward: data.isPremiumReward,
        createdAt: createdAnchor,
        updatedAt: updatedAnchor
      }
    });

    modelIdMap["menu_item"].set(i, record.id);
  }
}
async function seedloyalty_programme(prisma: any, modelIdMap: any): Promise<void> {
  const now = new Date();
  const addDays = (d: Date, n: number) => new Date(d.getTime() + n * 86400000);

  const loyaltyProgrammeData = [
    {
      name: "Starter Potato Fan",
      isActive: true,
      pointsPerCompletedOrder: 1,
      rewardPointsCost: 10,
      rewardDescription: "Earn 1 point per completed order. Collect 10 points to get a free standard topping on your next jacket potato purchase.",
      rewardMeta: {
        type: "FREE_STANDARD_TOPPING",
        applicableCategory: "TOPPING",
        maxFreeItems: 1
      },
      timeAnchor: -45,
      updatedAnchor: -15
    },
    {
      name: "Spud Enthusiast Tier",
      isActive: true,
      pointsPerCompletedOrder: 2,
      rewardPointsCost: 20,
      rewardDescription: "Get 2 points for every order! Redeem 20 points for a free premium topping or extra cheese portion on any jacket potato.",
      rewardMeta: {
        type: "FREE_PREMIUM_TOPPING",
        applicableCategory: "TOPPING",
        maxFreeItems: 1
      },
      timeAnchor: -20,
      updatedAnchor: -5
    },
    {
      name: "Ultimate Jacket Boss",
      isActive: true,
      pointsPerCompletedOrder: 3,
      rewardPointsCost: 50,
      rewardDescription: "Boss level: Earn 3 points per order. Swap 50 points for a completely free basic jacket potato with butter and one topping.",
      rewardMeta: {
        type: "FREE_MEAL_DEAL",
        applicableCategory: "BASE",
        maxFreeItems: 1
      },
      timeAnchor: -60,
      updatedAnchor: -40
    },
    {
      name: "Early Bird Special (Archived)",
      isActive: false,
      pointsPerCompletedOrder: 1,
      rewardPointsCost: 5,
      rewardDescription: "Our launch special! 5 points earned you a free drink. This programme is no longer active but history remains.",
      rewardMeta: {
        type: "FREE_DRINK",
        applicableCategory: "BEVERAGE",
        maxFreeItems: 1
      },
      timeAnchor: -120,
      updatedAnchor: -90
    }
  ];

  modelIdMap["loyalty_programme"] = new Map<number, string>();

  for (let i = 0; i < loyaltyProgrammeData.length; i++) {
    const data = loyaltyProgrammeData[i];
    const createdAnchor = addDays(now, data.timeAnchor);
    const updatedAnchor = addDays(now, data.updatedAnchor);

    const record = await prisma.loyalty_programme.create({
      data: {
        name: data.name,
        isActive: data.isActive,
        pointsPerCompletedOrder: data.pointsPerCompletedOrder,
        rewardPointsCost: data.rewardPointsCost,
        rewardDescription: data.rewardDescription,
        rewardMeta: data.rewardMeta,
        createdAt: createdAnchor,
        updatedAt: updatedAnchor
      }
    });

    modelIdMap["loyalty_programme"].set(i, record.id);
  }
}
async function seedsale_order(prisma: any, modelIdMap: any): Promise<void> {
  const baseDate = new Date();
  const addDays = (d: Date, n: number) => new Date(d.getTime() + n * 86400000);

  // Helper to generate a unique order number
  const generateOrderNum = (index: number) => `ORD-${baseDate.getFullYear()}${String(baseDate.getMonth() + 1).padStart(2, '0')}-00${index + 1}`;

  const orderData = [
    {
      orderNumber: generateOrderNum(0),
      parentCustomerIndex: 0,
      parentUserIndex: 0,
      status: "DONE",
      paymentMethod: "CASH",
      subtotalPrice: 8.90,
      rewardDiscountPrice: 0.00,
      totalPrice: 8.90,
      rewardApplied: false,
      loyaltyPointsEarned: 8,
      loyaltyPointsRedeemed: 0,
      buildTitle: "Plain Jacket with Beans & Cheddar",
      customerSnapshot: { name: "Oliver Smith", phone: "07700900001", dietaryNotesText: "Allergic to peanuts", dietaryTags: ["NUT_FREE"], paymentPreference: "CASH", loyaltyPointsBefore: 112 },
      pricingSnapshot: { base: { id: "base_1", name: "Jacket Potato", unitPrice: 6.50 }, toppings: [{ id: "top_1", name: "Baked Beans", unitPrice: 1.20 }, { id: "top_2", name: "Cheddar Cheese", unitPrice: 1.20 }], subtotalPrice: 8.90, rewardDiscountPrice: 0.00, totalPrice: 8.90 },
      timeAnchor: -2,
      isCompleted: true,
      isCancelled: false
    },
    {
      orderNumber: generateOrderNum(1),
      parentCustomerIndex: 1,
      parentUserIndex: 1,
      status: "DONE",
      paymentMethod: "CASH",
      subtotalPrice: 7.70,
      rewardDiscountPrice: 0.00,
      totalPrice: 7.70,
      rewardApplied: false,
      loyaltyPointsEarned: 7,
      loyaltyPointsRedeemed: 0,
      buildTitle: "Dairy-Free Potato with Extra Beans",
      customerSnapshot: { name: "Amelia Davies", phone: "07700900002", dietaryNotesText: "Dairy-free diet", dietaryTags: ["DAIRY_FREE"], paymentPreference: "CASH", loyaltyPointsBefore: 38 },
      pricingSnapshot: { base: { id: "base_1", name: "Jacket Potato", unitPrice: 6.50 }, toppings: [{ id: "top_1", name: "Baked Beans", unitPrice: 1.20 }], subtotalPrice: 7.70, rewardDiscountPrice: 0.00, totalPrice: 7.70 },
      timeAnchor: -4,
      isCompleted: true,
      isCancelled: false
    },
    {
      orderNumber: generateOrderNum(2),
      parentCustomerIndex: 2,
      parentUserIndex: 2,
      status: "TODO",
      paymentMethod: "CASH",
      subtotalPrice: 9.50,
      rewardDiscountPrice: 0.00,
      totalPrice: 9.50,
      rewardApplied: false,
      loyaltyPointsEarned: 9,
      loyaltyPointsRedeemed: 0,
      buildTitle: "Tuna Mayo Jacket Special",
      customerSnapshot: { name: "George Taylor", phone: "07700900003", dietaryNotesText: "Clean ingredients", dietaryTags: ["PESCATARIAN"], paymentPreference: "CASH", loyaltyPointsBefore: 201 },
      pricingSnapshot: { base: { id: "base_1", name: "Jacket Potato", unitPrice: 6.50 }, toppings: [{ id: "top_3", name: "Tuna Mayo", unitPrice: 3.00 }], subtotalPrice: 9.50, rewardDiscountPrice: 0.00, totalPrice: 9.50 },
      timeAnchor: 0,
      isCompleted: false,
      isCancelled: false
    },
    {
      orderNumber: generateOrderNum(3),
      parentCustomerIndex: 3,
      parentUserIndex: 3,
      status: "IN_PROGRESS",
      paymentMethod: "CREDIT_CARD",
      subtotalPrice: 10.50,
      rewardDiscountPrice: 5.00,
      totalPrice: 5.50,
      rewardApplied: true,
      loyaltyPointsEarned: 5,
      loyaltyPointsRedeemed: 50,
      buildTitle: "Ultimate Cheese Burst Potato",
      customerSnapshot: { name: "Isla Brown", phone: "07700900004", dietaryNotesText: "Extra butter and cheese", dietaryTags: ["EXTRA_CHEESE"], paymentPreference: "CASH", loyaltyPointsBefore: 125 },
      pricingSnapshot: { base: { id: "base_1", name: "Jacket Potato", unitPrice: 6.50 }, toppings: [{ id: "top_4", name: "Extra Cheese", unitPrice: 2.00 }, { id: "top_5", name: "Bacon", unitPrice: 2.00 }], subtotalPrice: 10.50, rewardDiscountPrice: 5.00, totalPrice: 5.50 },
      timeAnchor: -1,
      isCompleted: false,
      isCancelled: false
    },
    {
      orderNumber: generateOrderNum(4),
      parentCustomerIndex: 4,
      parentUserIndex: 4,
      status: "DONE",
      paymentMethod: "CASH",
      subtotalPrice: 8.50,
      rewardDiscountPrice: 0.00,
      totalPrice: 8.50,
      rewardApplied: false,
      loyaltyPointsEarned: 8,
      loyaltyPointsRedeemed: 0,
      buildTitle: "Gluten-Free Veggie Delight",
      customerSnapshot: { name: "Harry Wilson", phone: "07700900005", dietaryNotesText: "Gluten intolerance", dietaryTags: ["GLUTEN_FREE"], paymentPreference: "CASH", loyaltyPointsBefore: 292 },
      pricingSnapshot: { base: { id: "base_1", name: "Jacket Potato", unitPrice: 6.50 }, toppings: [{ id: "top_6", name: "Coleslaw", unitPrice: 2.00 }], subtotalPrice: 8.50, rewardDiscountPrice: 0.00, totalPrice: 8.50 },
      timeAnchor: -10,
      isCompleted: true,
      isCancelled: false
    },
    {
      orderNumber: generateOrderNum(5),
      parentCustomerIndex: 5,
      parentUserIndex: 0,
      status: "CANCELLED",
      paymentMethod: "CREDIT_CARD",
      subtotalPrice: 9.00,
      rewardDiscountPrice: 0.00,
      totalPrice: 9.00,
      rewardApplied: false,
      loyaltyPointsEarned: 0,
      loyaltyPointsRedeemed: 0,
      buildTitle: "Vegan Chilli Potato",
      customerSnapshot: { name: "Ava Evans", phone: "07700900006", dietaryNotesText: "Plant-based only", dietaryTags: ["VEGAN"], paymentPreference: "CREDIT_CARD", loyaltyPointsBefore: 15 },
      pricingSnapshot: { base: { id: "base_1", name: "Jacket Potato", unitPrice: 6.50 }, toppings: [{ id: "top_7", name: "Vegan Chilli", unitPrice: 2.50 }], subtotalPrice: 9.00, rewardDiscountPrice: 0.00, totalPrice: 9.00 },
      timeAnchor: -5,
      isCompleted: false,
      isCancelled: true
    },
    {
      orderNumber: generateOrderNum(6),
      parentCustomerIndex: 6,
      parentUserIndex: 1,
      status: "DONE",
      paymentMethod: "CREDIT_CARD",
      subtotalPrice: 11.00,
      rewardDiscountPrice: 0.00,
      totalPrice: 11.00,
      rewardApplied: false,
      loyaltyPointsEarned: 11,
      loyaltyPointsRedeemed: 0,
      buildTitle: "Spicy Jalapeno Chicken",
      customerSnapshot: { name: "Noah Thomas", phone: "07700900007", dietaryNotesText: "Extra jalapenos", dietaryTags: ["SPICY_LOVER"], paymentPreference: "CREDIT_CARD", loyaltyPointsBefore: 84 },
      pricingSnapshot: { base: { id: "base_1", name: "Jacket Potato", unitPrice: 6.50 }, toppings: [{ id: "top_8", name: "Spicy Chicken", unitPrice: 3.50 }, { id: "top_9", name: "Jalapenos", unitPrice: 1.00 }], subtotalPrice: 11.00, rewardDiscountPrice: 0.00, totalPrice: 11.00 },
      timeAnchor: -20,
      isCompleted: true,
      isCancelled: false
    },
    {
      orderNumber: generateOrderNum(7),
      parentCustomerIndex: 7,
      parentUserIndex: 2,
      status: "TODO",
      paymentMethod: "CREDIT_CARD",
      subtotalPrice: 7.50,
      rewardDiscountPrice: 0.00,
      totalPrice: 7.50,
      rewardApplied: false,
      loyaltyPointsEarned: 7,
      loyaltyPointsRedeemed: 0,
      buildTitle: "Garlic-Free Plain Cheese",
      customerSnapshot: { name: "Mia Roberts", phone: "07700900008", dietaryNotesText: "No garlic/onion", dietaryTags: ["ALLIUM_FREE"], paymentPreference: "CREDIT_CARD", loyaltyPointsBefore: 53 },
      pricingSnapshot: { base: { id: "base_1", name: "Jacket Potato", unitPrice: 6.50 }, toppings: [{ id: "top_10", name: "Plain Cheese", unitPrice: 1.00 }], subtotalPrice: 7.50, rewardDiscountPrice: 0.00, totalPrice: 7.50 },
      timeAnchor: -2,
      isCompleted: false,
      isCancelled: false
    },
    {
      orderNumber: generateOrderNum(8),
      parentCustomerIndex: 8,
      parentUserIndex: 3,
      status: "IN_PROGRESS",
      paymentMethod: "ZELLE",
      subtotalPrice: 12.00,
      rewardDiscountPrice: 0.00,
      totalPrice: 12.00,
      rewardApplied: false,
      loyaltyPointsEarned: 12,
      loyaltyPointsRedeemed: 0,
      buildTitle: "High Protein Gym Special",
      customerSnapshot: { name: "Oscar Johnson", phone: "07700900009", dietaryNotesText: "High protein meal", dietaryTags: ["HIGH_PROTEIN"], paymentPreference: "CREDIT_CARD", loyaltyPointsBefore: 388 },
      pricingSnapshot: { base: { id: "base_1", name: "Jacket Potato", unitPrice: 6.50 }, toppings: [{ id: "top_11", name: "Chicken breast", unitPrice: 3.50 }, { id: "top_12", name: "Cottage Cheese", unitPrice: 2.00 }], subtotalPrice: 12.00, rewardDiscountPrice: 0.00, totalPrice: 12.00 },
      timeAnchor: -1,
      isCompleted: false,
      isCancelled: false
    },
    {
      orderNumber: generateOrderNum(9),
      parentCustomerIndex: 9,
      parentUserIndex: 4,
      status: "DONE",
      paymentMethod: "ZELLE",
      subtotalPrice: 8.00,
      rewardDiscountPrice: 0.00,
      totalPrice: 8.00,
      rewardApplied: false,
      loyaltyPointsEarned: 8,
      loyaltyPointsRedeemed: 0,
      buildTitle: "Low Salt Salad Potato",
      customerSnapshot: { name: "Sophia Wright", phone: "07700900010", dietaryNotesText: "Minimal salt", dietaryTags: ["LOW_SALT"], paymentPreference: "ZELLE", loyaltyPointsBefore: 0 },
      pricingSnapshot: { base: { id: "base_1", name: "Jacket Potato", unitPrice: 6.50 }, toppings: [{ id: "top_13", name: "Side Salad", unitPrice: 1.50 }], subtotalPrice: 8.00, rewardDiscountPrice: 0.00, totalPrice: 8.00 },
      timeAnchor: -35,
      isCompleted: true,
      isCancelled: false
    },
    {
      orderNumber: generateOrderNum(10),
      parentCustomerIndex: 10,
      parentUserIndex: 0,
      status: "TODO",
      paymentMethod: "CASH",
      subtotalPrice: 8.90,
      rewardDiscountPrice: 0.00,
      totalPrice: 8.90,
      rewardApplied: false,
      loyaltyPointsEarned: 8,
      loyaltyPointsRedeemed: 0,
      buildTitle: "Traditional British Classic",
      customerSnapshot: { name: "William Walker", phone: "07700900011", dietaryNotesText: "Traditional toppings", dietaryTags: ["TRADITIONAL"], paymentPreference: "ZELLE", loyaltyPointsBefore: 42 },
      pricingSnapshot: { base: { id: "base_1", name: "Jacket Potato", unitPrice: 6.50 }, toppings: [{ id: "top_1", name: "Baked Beans", unitPrice: 1.20 }, { id: "top_2", name: "Cheddar Cheese", unitPrice: 1.20 }], subtotalPrice: 8.90, rewardDiscountPrice: 0.00, totalPrice: 8.90 },
      timeAnchor: -1,
      isCompleted: false,
      isCancelled: false
    },
    {
      orderNumber: generateOrderNum(11),
      parentCustomerIndex: 11,
      parentUserIndex: 1,
      status: "DONE",
      paymentMethod: "ZELLE",
      subtotalPrice: 9.50,
      rewardDiscountPrice: 0.00,
      totalPrice: 9.50,
      rewardApplied: false,
      loyaltyPointsEarned: 9,
      loyaltyPointsRedeemed: 0,
      buildTitle: "Halal Coleslaw Special",
      customerSnapshot: { name: "Grace Robinson", phone: "07700900012", dietaryNotesText: "Strict Halal diet", dietaryTags: ["HALAL_COMPLIANT"], paymentPreference: "ZELLE", loyaltyPointsBefore: 101 },
      pricingSnapshot: { base: { id: "base_1", name: "Jacket Potato", unitPrice: 6.50 }, toppings: [{ id: "top_6", name: "Coleslaw", unitPrice: 2.00 }, { id: "top_10", name: "Plain Cheese", unitPrice: 1.00 }], subtotalPrice: 9.50, rewardDiscountPrice: 0.00, totalPrice: 9.50 },
      timeAnchor: -60,
      isCompleted: true,
      isCancelled: false
    },
    {
      orderNumber: generateOrderNum(12),
      parentCustomerIndex: 0,
      parentUserIndex: 2,
      status: "DONE",
      paymentMethod: "CREDIT_CARD",
      subtotalPrice: 8.90,
      rewardDiscountPrice: 0.00,
      totalPrice: 8.90,
      rewardApplied: false,
      loyaltyPointsEarned: 8,
      loyaltyPointsRedeemed: 0,
      buildTitle: "Weekend Plain Jacket",
      customerSnapshot: { name: "Oliver Smith", phone: "07700900001", dietaryNotesText: "Allergic to peanuts", dietaryTags: ["NUT_FREE"], paymentPreference: "CASH", loyaltyPointsBefore: 120 },
      pricingSnapshot: { base: { id: "base_1", name: "Jacket Potato", unitPrice: 6.50 }, toppings: [{ id: "top_1", name: "Baked Beans", unitPrice: 1.20 }, { id: "top_2", name: "Cheddar Cheese", unitPrice: 1.20 }], subtotalPrice: 8.90, rewardDiscountPrice: 0.00, totalPrice: 8.90 },
      timeAnchor: -15,
      isCompleted: true,
      isCancelled: false
    },
    {
      orderNumber: generateOrderNum(13),
      parentCustomerIndex: 2,
      parentUserIndex: 3,
      status: "IN_PROGRESS",
      paymentMethod: "CASH",
      subtotalPrice: 13.50,
      rewardDiscountPrice: 0.00,
      totalPrice: 13.50,
      rewardApplied: false,
      loyaltyPointsEarned: 13,
      loyaltyPointsRedeemed: 0,
      buildTitle: "Double Tuna Family Pack",
      customerSnapshot: { name: "George Taylor", phone: "07700900003", dietaryNotesText: "Clean ingredients", dietaryTags: ["PESCATARIAN"], paymentPreference: "CASH", loyaltyPointsBefore: 210 },
      pricingSnapshot: { base: { id: "base_1", name: "Jacket Potato", unitPrice: 6.50 }, toppings: [{ id: "top_3", name: "Tuna Mayo", unitPrice: 3.00 }, { id: "top_3_extra", name: "Extra Tuna", unitPrice: 4.00 }], subtotalPrice: 13.50, rewardDiscountPrice: 0.00, totalPrice: 13.50 },
      timeAnchor: 0,
      isCompleted: false,
      isCancelled: false
    },
    {
      orderNumber: generateOrderNum(14),
      parentCustomerIndex: 4,
      parentUserIndex: 4,
      status: "TODO",
      paymentMethod: "CASH",
      subtotalPrice: 8.50,
      rewardDiscountPrice: 0.00,
      totalPrice: 8.50,
      rewardApplied: false,
      loyaltyPointsEarned: 8,
      loyaltyPointsRedeemed: 0,
      buildTitle: "Gluten-Free Quick Lunch",
      customerSnapshot: { name: "Harry Wilson", phone: "07700900005", dietaryNotesText: "Gluten intolerance", dietaryTags: ["GLUTEN_FREE"], paymentPreference: "CASH", loyaltyPointsBefore: 300 },
      pricingSnapshot: { base: { id: "base_1", name: "Jacket Potato", unitPrice: 6.50 }, toppings: [{ id: "top_6", name: "Coleslaw", unitPrice: 2.00 }], subtotalPrice: 8.50, rewardDiscountPrice: 0.00, totalPrice: 8.50 },
      timeAnchor: -3,
      isCompleted: false,
      isCancelled: false
    },
    {
      orderNumber: generateOrderNum(15),
      parentCustomerIndex: 8,
      parentUserIndex: 0,
      status: "DONE",
      paymentMethod: "CREDIT_CARD",
      subtotalPrice: 12.00,
      rewardDiscountPrice: 10.00,
      totalPrice: 2.00,
      rewardApplied: true,
      loyaltyPointsEarned: 2,
      loyaltyPointsRedeemed: 100,
      buildTitle: "Post-Workout Chicken Special",
      customerSnapshot: { name: "Oscar Johnson", phone: "07700900009", dietaryNotesText: "High protein meal", dietaryTags: ["HIGH_PROTEIN"], paymentPreference: "CREDIT_CARD", loyaltyPointsBefore: 500 },
      pricingSnapshot: { base: { id: "base_1", name: "Jacket Potato", unitPrice: 6.50 }, toppings: [{ id: "top_11", name: "Chicken breast", unitPrice: 3.50 }, { id: "top_12", name: "Cottage Cheese", unitPrice: 2.00 }], subtotalPrice: 12.00, rewardDiscountPrice: 10.00, totalPrice: 2.00 },
      timeAnchor: -45,
      isCompleted: true,
      isCancelled: false
    },
    {
      orderNumber: generateOrderNum(16),
      parentCustomerIndex: 9,
      parentUserIndex: 1,
      status: "CANCELLED",
      paymentMethod: "ZELLE",
      subtotalPrice: 8.00,
      rewardDiscountPrice: 0.00,
      totalPrice: 8.00,
      rewardApplied: false,
      loyaltyPointsEarned: 0,
      loyaltyPointsRedeemed: 0,
      buildTitle: "Cancelled Salad Potato",
      customerSnapshot: { name: "Sophia Wright", phone: "07700900010", dietaryNotesText: "Minimal salt", dietaryTags: ["LOW_SALT"], paymentPreference: "ZELLE", loyaltyPointsBefore: 8 },
      pricingSnapshot: { base: { id: "base_1", name: "Jacket Potato", unitPrice: 6.50 }, toppings: [{ id: "top_13", name: "Side Salad", unitPrice: 1.50 }], subtotalPrice: 8.00, rewardDiscountPrice: 0.00, totalPrice: 8.00 },
      timeAnchor: -12,
      isCompleted: false,
      isCancelled: true
    },
    {
      orderNumber: generateOrderNum(17),
      parentCustomerIndex: 10,
      parentUserIndex: 2,
      status: "IN_PROGRESS",
      paymentMethod: "ZELLE",
      subtotalPrice: 8.90,
      rewardDiscountPrice: 0.00,
      totalPrice: 8.90,
      rewardApplied: false,
      loyaltyPointsEarned: 8,
      loyaltyPointsRedeemed: 0,
      buildTitle: "Beans & Cheese Standard",
      customerSnapshot: { name: "William Walker", phone: "07700900011", dietaryNotesText: "Traditional toppings", dietaryTags: ["TRADITIONAL"], paymentPreference: "ZELLE", loyaltyPointsBefore: 50 },
      pricingSnapshot: { base: { id: "base_1", name: "Jacket Potato", unitPrice: 6.50 }, toppings: [{ id: "top_1", name: "Baked Beans", unitPrice: 1.20 }, { id: "top_2", name: "Cheddar Cheese", unitPrice: 1.20 }], subtotalPrice: 8.90, rewardDiscountPrice: 0.00, totalPrice: 8.90 },
      timeAnchor: -1,
      isCompleted: false,
      isCancelled: false
    },
    {
      orderNumber: generateOrderNum(18),
      parentCustomerIndex: 11,
      parentUserIndex: 3,
      status: "DONE",
      paymentMethod: "CASH",
      subtotalPrice: 9.50,
      rewardDiscountPrice: 0.00,
      totalPrice: 9.50,
      rewardApplied: false,
      loyaltyPointsEarned: 9,
      loyaltyPointsRedeemed: 0,
      buildTitle: "Halal Veggie Combo",
      customerSnapshot: { name: "Grace Robinson", phone: "07700900012", dietaryNotesText: "Strict Halal diet", dietaryTags: ["HALAL_COMPLIANT"], paymentPreference: "ZELLE", loyaltyPointsBefore: 110 },
      pricingSnapshot: { base: { id: "base_1", name: "Jacket Potato", unitPrice: 6.50 }, toppings: [{ id: "top_6", name: "Coleslaw", unitPrice: 2.00 }, { id: "top_10", name: "Plain Cheese", unitPrice: 1.00 }], subtotalPrice: 9.50, rewardDiscountPrice: 0.00, totalPrice: 9.50 },
      timeAnchor: -80,
      isCompleted: true,
      isCancelled: false
    },
    {
      orderNumber: generateOrderNum(19),
      parentCustomerIndex: 3,
      parentUserIndex: 4,
      status: "TODO",
      paymentMethod: "CASH",
      subtotalPrice: 10.50,
      rewardDiscountPrice: 0.00,
      totalPrice: 10.50,
      rewardApplied: false,
      loyaltyPointsEarned: 10,
      loyaltyPointsRedeemed: 0,
      buildTitle: "Extra Butter & Cheese Delight",
      customerSnapshot: { name: "Isla Brown", phone: "07700900004", dietaryNotesText: "Extra butter and cheese", dietaryTags: ["EXTRA_CHEESE"], paymentPreference: "CASH", loyaltyPointsBefore: 130 },
      pricingSnapshot: { base: { id: "base_1", name: "Jacket Potato", unitPrice: 6.50 }, toppings: [{ id: "top_4", name: "Extra Cheese", unitPrice: 2.00 }, { id: "top_5", name: "Bacon", unitPrice: 2.00 }], subtotalPrice: 10.50, rewardDiscountPrice: 0.00, totalPrice: 10.50 },
      timeAnchor: 0,
      isCompleted: false,
      isCancelled: false
    }
  ];

  modelIdMap["sale_order"] = new Map<number, string>();

  for (let i = 0; i < orderData.length; i++) {
    const data = orderData[i];
    
    const customerId = modelIdMap["customer"].get(data.parentCustomerIndex);
    const createdById = modelIdMap["account_user"].get(data.parentUserIndex);

    const createdAt = addDays(baseDate, data.timeAnchor);
    const updatedAt = addDays(createdAt, 1);
    const completedAt = data.isCompleted ? addDays(createdAt, 1) : null;
    const cancelledAt = data.isCancelled ? addDays(createdAt, 1) : null;

    if (!customerId || !createdById) continue;

    const record = await prisma.sale_order.create({
      data: {
        orderNumber: data.orderNumber,
        customerId: customerId,
        createdById: createdById,
        status: data.status as any,
        paymentMethod: data.paymentMethod as any,
        subtotalPrice: data.subtotalPrice,
        rewardDiscountPrice: data.rewardDiscountPrice,
        totalPrice: data.totalPrice,
        rewardApplied: data.rewardApplied,
        loyaltyPointsEarned: data.loyaltyPointsEarned,
        loyaltyPointsRedeemed: data.loyaltyPointsRedeemed,
        buildTitle: data.buildTitle,
        customerSnapshot: data.customerSnapshot,
        pricingSnapshot: data.pricingSnapshot,
        createdAt: createdAt,
        updatedAt: updatedAt,
        completedAt: completedAt,
        cancelledAt: cancelledAt
      }
    });

    modelIdMap["sale_order"].set(i, record.id);
  }
}
async function seedsale_order_item(prisma: any, modelIdMap: any): Promise<void> {
  const modelData = [
    {
      parentOrderIndex: 0,
      parentMenuItemIndex: 0,
      category: "BASE",
      itemName: "Classic Jacket Potato",
      unitPrice: 5.99,
      quantity: 1,
      lineTotalPrice: 5.99,
      isRewardFree: false,
      sortOrder: 0,
      snapshot: { originalMenuItemId: "mock_id", stockState: "IN_STOCK", category: "BASE" }
    },
    {
      parentOrderIndex: 0,
      parentMenuItemIndex: 4,
      category: "TOPPING",
      itemName: "Cheddar Cheese",
      unitPrice: 1.50,
      quantity: 1,
      lineTotalPrice: 1.50,
      isRewardFree: false,
      sortOrder: 1,
      snapshot: { originalMenuItemId: "mock_id", stockState: "IN_STOCK", category: "TOPPING" }
    },
    {
      parentOrderIndex: 0,
      parentMenuItemIndex: 5,
      category: "TOPPING",
      itemName: "Baked Beans",
      unitPrice: 1.20,
      quantity: 1,
      lineTotalPrice: 1.20,
      isRewardFree: false,
      sortOrder: 2,
      snapshot: { originalMenuItemId: "mock_id", stockState: "IN_STOCK", category: "TOPPING" }
    },
    {
      parentOrderIndex: 1,
      parentMenuItemIndex: 1,
      category: "BASE",
      itemName: "Sweet Potato Base",
      unitPrice: 6.49,
      quantity: 1,
      lineTotalPrice: 6.49,
      isRewardFree: false,
      sortOrder: 0,
      snapshot: { originalMenuItemId: "mock_id", stockState: "IN_STOCK", category: "BASE" }
    },
    {
      parentOrderIndex: 1,
      parentMenuItemIndex: 5,
      category: "TOPPING",
      itemName: "Baked Beans",
      unitPrice: 1.20,
      quantity: 1,
      lineTotalPrice: 1.20,
      isRewardFree: false,
      sortOrder: 1,
      snapshot: { originalMenuItemId: "mock_id", stockState: "IN_STOCK", category: "TOPPING" }
    },
    {
      parentOrderIndex: 2,
      parentMenuItemIndex: 2,
      category: "BASE",
      itemName: "Large Baked Potato",
      unitPrice: 7.99,
      quantity: 1,
      lineTotalPrice: 7.99,
      isRewardFree: false,
      sortOrder: 0,
      snapshot: { originalMenuItemId: "mock_id", stockState: "IN_STOCK", category: "BASE" }
    },
    {
      parentOrderIndex: 2,
      parentMenuItemIndex: 6,
      category: "TOPPING",
      itemName: "Tuna Mayo",
      unitPrice: 2.00,
      quantity: 1,
      lineTotalPrice: 2.00,
      isRewardFree: false,
      sortOrder: 1,
      snapshot: { originalMenuItemId: "mock_id", stockState: "IN_STOCK", category: "TOPPING" }
    },
    {
      parentOrderIndex: 3,
      parentMenuItemIndex: 0,
      category: "BASE",
      itemName: "Classic Jacket Potato",
      unitPrice: 5.99,
      quantity: 1,
      lineTotalPrice: 5.99,
      isRewardFree: false,
      sortOrder: 0,
      snapshot: { originalMenuItemId: "mock_id", stockState: "IN_STOCK", category: "BASE" }
    },
    {
      parentOrderIndex: 3,
      parentMenuItemIndex: 4,
      category: "TOPPING",
      itemName: "Cheddar Cheese",
      unitPrice: 1.50,
      quantity: 2,
      lineTotalPrice: 3.00,
      isRewardFree: false,
      sortOrder: 1,
      snapshot: { originalMenuItemId: "mock_id", stockState: "IN_STOCK", category: "TOPPING" }
    },
    {
      parentOrderIndex: 3,
      parentMenuItemIndex: 8,
      category: "TOPPING",
      itemName: "Pulled Pork",
      unitPrice: 4.00,
      quantity: 1,
      lineTotalPrice: 4.00,
      isRewardFree: true,
      sortOrder: 2,
      snapshot: { originalMenuItemId: "mock_id", stockState: "OUT_OF_STOCK", category: "TOPPING" }
    },
    {
      parentOrderIndex: 4,
      parentMenuItemIndex: 1,
      category: "BASE",
      itemName: "Sweet Potato Base",
      unitPrice: 6.49,
      quantity: 1,
      lineTotalPrice: 6.49,
      isRewardFree: false,
      sortOrder: 0,
      snapshot: { originalMenuItemId: "mock_id", stockState: "IN_STOCK", category: "BASE" }
    },
    {
      parentOrderIndex: 4,
      parentMenuItemIndex: 9,
      category: "TOPPING",
      itemName: "Sour Cream & Chives",
      unitPrice: 1.00,
      quantity: 1,
      lineTotalPrice: 1.00,
      isRewardFree: false,
      sortOrder: 1,
      snapshot: { originalMenuItemId: "mock_id", stockState: "OUT_OF_STOCK", category: "TOPPING" }
    },
    {
      parentOrderIndex: 5,
      parentMenuItemIndex: 0,
      category: "BASE",
      itemName: "Classic Jacket Potato",
      unitPrice: 5.99,
      quantity: 1,
      lineTotalPrice: 5.99,
      isRewardFree: false,
      sortOrder: 0,
      snapshot: { originalMenuItemId: "mock_id", stockState: "IN_STOCK", category: "BASE" }
    },
    {
      parentOrderIndex: 5,
      parentMenuItemIndex: 7,
      category: "TOPPING",
      itemName: "Spicy Beef Chilli",
      unitPrice: 3.50,
      quantity: 1,
      lineTotalPrice: 3.50,
      isRewardFree: false,
      sortOrder: 1,
      snapshot: { originalMenuItemId: "mock_id", stockState: "OUT_OF_STOCK", category: "TOPPING" }
    },
    {
      parentOrderIndex: 6,
      parentMenuItemIndex: 2,
      category: "BASE",
      itemName: "Large Baked Potato",
      unitPrice: 7.99,
      quantity: 1,
      lineTotalPrice: 7.99,
      isRewardFree: false,
      sortOrder: 0,
      snapshot: { originalMenuItemId: "mock_id", stockState: "IN_STOCK", category: "BASE" }
    },
    {
      parentOrderIndex: 6,
      parentMenuItemIndex: 4,
      category: "TOPPING",
      itemName: "Cheddar Cheese",
      unitPrice: 1.50,
      quantity: 1,
      lineTotalPrice: 1.50,
      isRewardFree: false,
      sortOrder: 1,
      snapshot: { originalMenuItemId: "mock_id", stockState: "IN_STOCK", category: "TOPPING" }
    },
    {
      parentOrderIndex: 7,
      parentMenuItemIndex: 0,
      category: "BASE",
      itemName: "Classic Jacket Potato",
      unitPrice: 5.99,
      quantity: 1,
      lineTotalPrice: 5.99,
      isRewardFree: false,
      sortOrder: 0,
      snapshot: { originalMenuItemId: "mock_id", stockState: "IN_STOCK", category: "BASE" }
    },
    {
      parentOrderIndex: 7,
      parentMenuItemIndex: 4,
      category: "TOPPING",
      itemName: "Cheddar Cheese",
      unitPrice: 1.50,
      quantity: 1,
      lineTotalPrice: 1.50,
      isRewardFree: false,
      sortOrder: 1,
      snapshot: { originalMenuItemId: "mock_id", stockState: "IN_STOCK", category: "TOPPING" }
    },
    {
      parentOrderIndex: 8,
      parentMenuItemIndex: 2,
      category: "BASE",
      itemName: "Large Baked Potato",
      unitPrice: 7.99,
      quantity: 1,
      lineTotalPrice: 7.99,
      isRewardFree: false,
      sortOrder: 0,
      snapshot: { originalMenuItemId: "mock_id", stockState: "IN_STOCK", category: "BASE" }
    },
    {
      parentOrderIndex: 8,
      parentMenuItemIndex: 8,
      category: "TOPPING",
      itemName: "Pulled Pork",
      unitPrice: 4.00,
      quantity: 1,
      lineTotalPrice: 4.00,
      isRewardFree: false,
      sortOrder: 1,
      snapshot: { originalMenuItemId: "mock_id", stockState: "OUT_OF_STOCK", category: "TOPPING" }
    },
    {
      parentOrderIndex: 9,
      parentMenuItemIndex: 1,
      category: "BASE",
      itemName: "Sweet Potato Base",
      unitPrice: 6.49,
      quantity: 1,
      lineTotalPrice: 6.49,
      isRewardFree: false,
      sortOrder: 0,
      snapshot: { originalMenuItemId: "mock_id", stockState: "IN_STOCK", category: "BASE" }
    },
    {
      parentOrderIndex: 9,
      parentMenuItemIndex: 9,
      category: "TOPPING",
      itemName: "Sour Cream & Chives",
      unitPrice: 1.00,
      quantity: 1,
      lineTotalPrice: 1.00,
      isRewardFree: false,
      sortOrder: 1,
      snapshot: { originalMenuItemId: "mock_id", stockState: "OUT_OF_STOCK", category: "TOPPING" }
    },
    {
      parentOrderIndex: 10,
      parentMenuItemIndex: 0,
      category: "BASE",
      itemName: "Classic Jacket Potato",
      unitPrice: 5.99,
      quantity: 1,
      lineTotalPrice: 5.99,
      isRewardFree: false,
      sortOrder: 0,
      snapshot: { originalMenuItemId: "mock_id", stockState: "IN_STOCK", category: "BASE" }
    },
    {
      parentOrderIndex: 10,
      parentMenuItemIndex: 5,
      category: "TOPPING",
      itemName: "Baked Beans",
      unitPrice: 1.20,
      quantity: 1,
      lineTotalPrice: 1.20,
      isRewardFree: false,
      sortOrder: 1,
      snapshot: { originalMenuItemId: "mock_id", stockState: "IN_STOCK", category: "TOPPING" }
    },
    {
      parentOrderIndex: 10,
      parentMenuItemIndex: 4,
      category: "TOPPING",
      itemName: "Cheddar Cheese",
      unitPrice: 1.50,
      quantity: 1,
      lineTotalPrice: 1.50,
      isRewardFree: false,
      sortOrder: 2,
      snapshot: { originalMenuItemId: "mock_id", stockState: "IN_STOCK", category: "TOPPING" }
    },
    {
      parentOrderIndex: 11,
      parentMenuItemIndex: 1,
      category: "BASE",
      itemName: "Sweet Potato Base",
      unitPrice: 6.49,
      quantity: 1,
      lineTotalPrice: 6.49,
      isRewardFree: false,
      sortOrder: 0,
      snapshot: { originalMenuItemId: "mock_id", stockState: "IN_STOCK", category: "BASE" }
    },
    {
      parentOrderIndex: 11,
      parentMenuItemIndex: 4,
      category: "TOPPING",
      itemName: "Cheddar Cheese",
      unitPrice: 1.50,
      quantity: 1,
      lineTotalPrice: 1.50,
      isRewardFree: false,
      sortOrder: 1,
      snapshot: { originalMenuItemId: "mock_id", stockState: "IN_STOCK", category: "TOPPING" }
    },
    {
      parentOrderIndex: 12,
      parentMenuItemIndex: 0,
      category: "BASE",
      itemName: "Classic Jacket Potato",
      unitPrice: 5.99,
      quantity: 1,
      lineTotalPrice: 5.99,
      isRewardFree: false,
      sortOrder: 0,
      snapshot: { originalMenuItemId: "mock_id", stockState: "IN_STOCK", category: "BASE" }
    },
    {
      parentOrderIndex: 12,
      parentMenuItemIndex: 5,
      category: "TOPPING",
      itemName: "Baked Beans",
      unitPrice: 1.20,
      quantity: 1,
      lineTotalPrice: 1.20,
      isRewardFree: false,
      sortOrder: 1,
      snapshot: { originalMenuItemId: "mock_id", stockState: "IN_STOCK", category: "TOPPING" }
    },
    {
      parentOrderIndex: 13,
      parentMenuItemIndex: 2,
      category: "BASE",
      itemName: "Large Baked Potato",
      unitPrice: 7.99,
      quantity: 1,
      lineTotalPrice: 7.99,
      isRewardFree: false,
      sortOrder: 0,
      snapshot: { originalMenuItemId: "mock_id", stockState: "IN_STOCK", category: "BASE" }
    },
    {
      parentOrderIndex: 13,
      parentMenuItemIndex: 6,
      category: "TOPPING",
      itemName: "Tuna Mayo",
      unitPrice: 2.00,
      quantity: 2,
      lineTotalPrice: 4.00,
      isRewardFree: false,
      sortOrder: 1,
      snapshot: { originalMenuItemId: "mock_id", stockState: "IN_STOCK", category: "TOPPING" }
    },
    {
      parentOrderIndex: 14,
      parentMenuItemIndex: 1,
      category: "BASE",
      itemName: "Sweet Potato Base",
      unitPrice: 6.49,
      quantity: 1,
      lineTotalPrice: 6.49,
      isRewardFree: false,
      sortOrder: 0,
      snapshot: { originalMenuItemId: "mock_id", stockState: "IN_STOCK", category: "BASE" }
    },
    {
      parentOrderIndex: 14,
      parentMenuItemIndex: 9,
      category: "TOPPING",
      itemName: "Sour Cream & Chives",
      unitPrice: 1.00,
      quantity: 1,
      lineTotalPrice: 1.00,
      isRewardFree: false,
      sortOrder: 1,
      snapshot: { originalMenuItemId: "mock_id", stockState: "OUT_OF_STOCK", category: "TOPPING" }
    },
    {
      parentOrderIndex: 15,
      parentMenuItemIndex: 2,
      category: "BASE",
      itemName: "Large Baked Potato",
      unitPrice: 7.99,
      quantity: 1,
      lineTotalPrice: 7.99,
      isRewardFree: false,
      sortOrder: 0,
      snapshot: { originalMenuItemId: "mock_id", stockState: "IN_STOCK", category: "BASE" }
    },
    {
      parentOrderIndex: 15,
      parentMenuItemIndex: 8,
      category: "TOPPING",
      itemName: "Pulled Pork",
      unitPrice: 4.00,
      quantity: 1,
      lineTotalPrice: 4.00,
      isRewardFree: true,
      sortOrder: 1,
      snapshot: { originalMenuItemId: "mock_id", stockState: "OUT_OF_STOCK", category: "TOPPING" }
    },
    {
      parentOrderIndex: 16,
      parentMenuItemIndex: 0,
      category: "BASE",
      itemName: "Classic Jacket Potato",
      unitPrice: 5.99,
      quantity: 1,
      lineTotalPrice: 5.99,
      isRewardFree: false,
      sortOrder: 0,
      snapshot: { originalMenuItemId: "mock_id", stockState: "IN_STOCK", category: "BASE" }
    },
    {
      parentOrderIndex: 16,
      parentMenuItemIndex: 4,
      category: "TOPPING",
      itemName: "Cheddar Cheese",
      unitPrice: 1.50,
      quantity: 1,
      lineTotalPrice: 1.50,
      isRewardFree: false,
      sortOrder: 1,
      snapshot: { originalMenuItemId: "mock_id", stockState: "IN_STOCK", category: "TOPPING" }
    },
    {
      parentOrderIndex: 17,
      parentMenuItemIndex: 0,
      category: "BASE",
      itemName: "Classic Jacket Potato",
      unitPrice: 5.99,
      quantity: 1,
      lineTotalPrice: 5.99,
      isRewardFree: false,
      sortOrder: 0,
      snapshot: { originalMenuItemId: "mock_id", stockState: "IN_STOCK", category: "BASE" }
    },
    {
      parentOrderIndex: 17,
      parentMenuItemIndex: 5,
      category: "TOPPING",
      itemName: "Baked Beans",
      unitPrice: 1.20,
      quantity: 1,
      lineTotalPrice: 1.20,
      isRewardFree: false,
      sortOrder: 1,
      snapshot: { originalMenuItemId: "mock_id", stockState: "IN_STOCK", category: "TOPPING" }
    },
    {
      parentOrderIndex: 18,
      parentMenuItemIndex: 1,
      category: "BASE",
      itemName: "Sweet Potato Base",
      unitPrice: 6.49,
      quantity: 1,
      lineTotalPrice: 6.49,
      isRewardFree: false,
      sortOrder: 0,
      snapshot: { originalMenuItemId: "mock_id", stockState: "IN_STOCK", category: "BASE" }
    },
    {
      parentOrderIndex: 18,
      parentMenuItemIndex: 9,
      category: "TOPPING",
      itemName: "Sour Cream & Chives",
      unitPrice: 1.00,
      quantity: 1,
      lineTotalPrice: 1.00,
      isRewardFree: false,
      sortOrder: 1,
      snapshot: { originalMenuItemId: "mock_id", stockState: "OUT_OF_STOCK", category: "TOPPING" }
    },
    {
      parentOrderIndex: 19,
      parentMenuItemIndex: 2,
      category: "BASE",
      itemName: "Large Baked Potato",
      unitPrice: 7.99,
      quantity: 1,
      lineTotalPrice: 7.99,
      isRewardFree: false,
      sortOrder: 0,
      snapshot: { originalMenuItemId: "mock_id", stockState: "IN_STOCK", category: "BASE" }
    },
    {
      parentOrderIndex: 19,
      parentMenuItemIndex: 4,
      category: "TOPPING",
      itemName: "Cheddar Cheese",
      unitPrice: 1.50,
      quantity: 2,
      lineTotalPrice: 3.00,
      isRewardFree: false,
      sortOrder: 1,
      snapshot: { originalMenuItemId: "mock_id", stockState: "IN_STOCK", category: "TOPPING" }
    },
    {
      parentOrderIndex: 19,
      parentMenuItemIndex: 8,
      category: "TOPPING",
      itemName: "Pulled Pork",
      unitPrice: 4.00,
      quantity: 1,
      lineTotalPrice: 4.00,
      isRewardFree: false,
      sortOrder: 2,
      snapshot: { originalMenuItemId: "mock_id", stockState: "OUT_OF_STOCK", category: "TOPPING" }
    }
  ];

  modelIdMap["sale_order_item"] = new Map<number, string>();

  for (let i = 0; i < modelData.length; i++) {
    const data = modelData[i];
    
    const orderId = modelIdMap["sale_order"].get(data.parentOrderIndex);
    const menuItemId = modelIdMap["menu_item"].get(data.parentMenuItemIndex);

    if (!orderId) continue;

    const record = await prisma.sale_order_item.create({
      data: {
        orderId: orderId,
        menuItemId: menuItemId || null,
        category: data.category as any,
        itemName: data.itemName,
        unitPrice: data.unitPrice,
        quantity: data.quantity,
        lineTotalPrice: data.lineTotalPrice,
        isRewardFree: data.isRewardFree,
        sortOrder: data.sortOrder,
        snapshot: data.snapshot
      }
    });

    modelIdMap["sale_order_item"].set(i, record.id);
  }
}
async function seedloyalty_ledger(prisma: any, modelIdMap: any): Promise<void> {
  const baseDate = new Date();
  const addDays = (d: Date, n: number) => new Date(d.getTime() + n * 86400000);

  const ledgerData = [
    {
      customerIndex: 0,
      orderIndex: 0,
      changePoints: 8,
      balanceAfter: 120,
      reasonCode: "ORDER_EARN",
      reasonDetail: "Points earned from completed order.",
      timeAnchor: -2
    },
    {
      customerIndex: 1,
      orderIndex: 1,
      changePoints: 7,
      balanceAfter: 45,
      reasonCode: "ORDER_EARN",
      reasonDetail: "Points earned from completed order.",
      timeAnchor: -3
    },
    {
      customerIndex: 4,
      orderIndex: 4,
      changePoints: 8,
      balanceAfter: 300,
      reasonCode: "ORDER_EARN",
      reasonDetail: "Points earned from completed order.",
      timeAnchor: -9
    },
    {
      customerIndex: 6,
      orderIndex: 6,
      changePoints: 11,
      balanceAfter: 95,
      reasonCode: "ORDER_EARN",
      reasonDetail: "Points earned from completed order.",
      timeAnchor: -19
    },
    {
      customerIndex: 9,
      orderIndex: 9,
      changePoints: 8,
      balanceAfter: 8,
      reasonCode: "ORDER_EARN",
      reasonDetail: "Points earned from completed order.",
      timeAnchor: -34
    },
    {
      customerIndex: 11,
      orderIndex: 11,
      changePoints: 9,
      balanceAfter: 110,
      reasonCode: "ORDER_EARN",
      reasonDetail: "Points earned from completed order.",
      timeAnchor: -59
    },
    {
      customerIndex: 0,
      orderIndex: 12,
      changePoints: 8,
      balanceAfter: 112,
      reasonCode: "ORDER_EARN",
      reasonDetail: "Points earned from completed order.",
      timeAnchor: -14
    },
    {
      customerIndex: 8,
      orderIndex: 15,
      changePoints: -100,
      balanceAfter: 400,
      reasonCode: "ORDER_REDEEM",
      reasonDetail: "Points redeemed for reward discount.",
      timeAnchor: -44
    },
    {
      customerIndex: 8,
      orderIndex: 15,
      changePoints: 2,
      balanceAfter: 402,
      reasonCode: "ORDER_EARN",
      reasonDetail: "Points earned from completed order.",
      timeAnchor: -44
    },
    {
      customerIndex: 11,
      orderIndex: 18,
      changePoints: 9,
      balanceAfter: 101,
      reasonCode: "ORDER_EARN",
      reasonDetail: "Points earned from completed order.",
      timeAnchor: -79
    },
    {
      customerIndex: 0,
      orderIndex: null,
      changePoints: 104,
      balanceAfter: 104,
      reasonCode: "SIGNUP_BONUS",
      reasonDetail: "Welcome bonus for new registration.",
      timeAnchor: -30
    },
    {
      customerIndex: 1,
      orderIndex: null,
      changePoints: 38,
      balanceAfter: 38,
      reasonCode: "MANUAL_ADD",
      reasonDetail: "Customer service gesture of goodwill.",
      timeAnchor: -20
    },
    {
      customerIndex: 2,
      orderIndex: null,
      changePoints: 210,
      balanceAfter: 210,
      reasonCode: "SIGNUP_BONUS",
      reasonDetail: "Welcome bonus for new registration.",
      timeAnchor: -50
    },
    {
      customerIndex: 3,
      orderIndex: null,
      changePoints: 80,
      balanceAfter: 80,
      reasonCode: "SIGNUP_BONUS",
      reasonDetail: "Welcome bonus for new registration.",
      timeAnchor: -60
    },
    {
      customerIndex: 4,
      orderIndex: null,
      changePoints: 292,
      balanceAfter: 292,
      reasonCode: "SIGNUP_BONUS",
      reasonDetail: "Welcome bonus for new registration.",
      timeAnchor: -100
    },
    {
      customerIndex: 5,
      orderIndex: null,
      changePoints: 15,
      balanceAfter: 15,
      reasonCode: "SIGNUP_BONUS",
      reasonDetail: "Welcome bonus for new registration.",
      timeAnchor: -120
    },
    {
      customerIndex: 6,
      orderIndex: null,
      changePoints: 84,
      balanceAfter: 84,
      reasonCode: "SIGNUP_BONUS",
      reasonDetail: "Welcome bonus for new registration.",
      timeAnchor: -150
    },
    {
      customerIndex: 7,
      orderIndex: null,
      changePoints: 60,
      balanceAfter: 60,
      reasonCode: "SIGNUP_BONUS",
      reasonDetail: "Welcome bonus for new registration.",
      timeAnchor: -200
    },
    {
      customerIndex: 8,
      orderIndex: null,
      changePoints: 500,
      balanceAfter: 500,
      reasonCode: "SIGNUP_BONUS",
      reasonDetail: "Welcome bonus for new registration.",
      timeAnchor: -250
    },
    {
      customerIndex: 10,
      orderIndex: null,
      changePoints: 50,
      balanceAfter: 50,
      reasonCode: "SIGNUP_BONUS",
      reasonDetail: "Welcome bonus for new registration.",
      timeAnchor: -180
    },
    {
      customerIndex: 11,
      orderIndex: null,
      changePoints: 92,
      balanceAfter: 92,
      reasonCode: "SIGNUP_BONUS",
      reasonDetail: "Welcome bonus for new registration.",
      timeAnchor: -300
    },
    {
      customerIndex: 3,
      orderIndex: null,
      changePoints: -10,
      balanceAfter: 70,
      reasonCode: "EXPIRED",
      reasonDetail: "Points expired due to inactivity.",
      timeAnchor: -5
    },
    {
      customerIndex: 5,
      orderIndex: null,
      changePoints: 5,
      balanceAfter: 20,
      reasonCode: "COMPENSATION",
      reasonDetail: "Apology for a delayed order.",
      timeAnchor: -10
    },
    {
      customerIndex: 7,
      orderIndex: null,
      changePoints: -5,
      balanceAfter: 55,
      reasonCode: "EXPIRED",
      reasonDetail: "Points expired due to inactivity.",
      timeAnchor: -15
    }
  ];

  modelIdMap["loyalty_ledger"] = new Map<number, string>();

  for (let i = 0; i < ledgerData.length; i++) {
    const data = ledgerData[i];
    
    const customerId = modelIdMap["customer"].get(data.customerIndex);
    const orderId = data.orderIndex !== null ? modelIdMap["sale_order"].get(data.orderIndex) : null;
    
    if (!customerId) continue;

    const createdAt = addDays(baseDate, data.timeAnchor);

    const record = await prisma.loyalty_ledger.create({
      data: {
        customerId: customerId,
        orderId: orderId,
        changePoints: data.changePoints,
        balanceAfter: data.balanceAfter,
        reasonCode: data.reasonCode,
        reasonDetail: data.reasonDetail,
        createdAt: createdAt
      }
    });

    modelIdMap["loyalty_ledger"].set(i, record.id);
  }
}
// === Seed Functions End ===

async function runSeedStep(stepName, fn) {
  try {
    await fn();
  } catch (error) {
    const err = error instanceof Error ? error : new Error(String(error));
    console.error(`[SEED_STEP_FAILED] ${stepName}`);
    throw err;
  }
}

async function main() {
  // Delete all data once in reverse topology order before inserts.
  await prisma.$executeRawUnsafe('SET FOREIGN_KEY_CHECKS = 0');
  try {
    await prisma.sale_order_item.deleteMany();
    await prisma.loyalty_ledger.deleteMany();
    await prisma.sale_order.deleteMany();
    await prisma.account_user.deleteMany();
    await prisma.customer.deleteMany();
    await prisma.menu_item.deleteMany();
    await prisma.loyalty_programme.deleteMany();
  } finally {
    await prisma.$executeRawUnsafe('SET FOREIGN_KEY_CHECKS = 1');
  }

  await runSeedStep('seedaccount_user', () => seedaccount_user(prisma, modelIdMap));
  await runSeedStep('seedcustomer', () => seedcustomer(prisma, modelIdMap));
  await runSeedStep('seedmenu_item', () => seedmenu_item(prisma, modelIdMap));
  await runSeedStep('seedloyalty_programme', () => seedloyalty_programme(prisma, modelIdMap));
  await runSeedStep('seedsale_order', () => seedsale_order(prisma, modelIdMap));
  await runSeedStep('seedsale_order_item', () => seedsale_order_item(prisma, modelIdMap));
  await runSeedStep('seedloyalty_ledger', () => seedloyalty_ledger(prisma, modelIdMap));
}

main()
  .catch((error) => {
    console.error(error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });