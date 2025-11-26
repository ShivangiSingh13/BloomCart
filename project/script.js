// script.js - Part 1: Data

const products = [
  // Batch 1 (First 8 items - Rows 1 & 2)
  {
    id: 1,
    name: "Monstera Deliciosa",
    category: "Plant",
    price: 25.0,
    img: "assets/1.jpg",
    desc: "The classic Swiss Cheese Plant. Perfect for indoor corners.",
  },
  {
    id: 2,
    name: "Fiddle Leaf Fig",
    category: "Plant",
    price: 45.0,
    img: "assets/2.webp",
    desc: "Tall, dramatic, and beautiful violin-shaped leaves.",
  },
  {
    id: 3,
    name: "Snake Plant",
    category: "Plant",
    price: 18.0,
    img: "assets/3.webp",
    desc: "Extremely low maintenance and air purifying.",
  },
  {
    id: 4,
    name: "Ergonomic Trowel",
    category: "Tool",
    price: 12.5,
    img: "assets/4.jpg",
    desc: "Stainless steel trowel with a soft-grip handle.",
  },
  {
    id: 5,
    name: "Aloe Vera",
    category: "Plant",
    price: 15.0,
    img: "assets/5.jpg",
    desc: "Medicinal succulent that heals cuts and burns.",
  },
  {
    id: 6,
    name: "Gardening Gloves",
    category: "Tool",
    price: 8.0,
    img: "assets/6.webp",
    desc: "Thorn-proof gloves for heavy-duty gardening.",
  },
  {
    id: 7,
    name: "Peace Lily",
    category: "Plant",
    price: 22.0,
    img: "assets/7.jpg",
    desc: "Beautiful white blooms and shade tolerant.",
  },
  {
    id: 8,
    name: "Watering Can",
    category: "Tool",
    price: 19.0,
    img: "assets/8.jpg",
    desc: "Vintage style metal watering can, 2L capacity.",
  },

  // Batch 2 (Lazy Load 1)
  {
    id: 9,
    name: "Pothos",
    category: "Plant",
    price: 10.0,
    img: "assets/9.webp",
    desc: "Fast-growing trailing vine, great for shelves.",
  },
  {
    id: 10,
    name: "Pruning Shears",
    category: "Tool",
    price: 28.0,
    img: "assets/10.webp",
    desc: "Sharp bypass pruners for clean cuts.",
  },
  {
    id: 11,
    name: "Rubber Plant",
    category: "Plant",
    price: 30.0,
    img: "assets/11.jpg",
    desc: "Dark glossy leaves, adds vertical height.",
  },
  {
    id: 12,
    name: "Ceramic Pot (White)",
    category: "Tool",
    price: 20.0,
    img: "assets/12.jpeg",
    desc: "Minimalist ceramic pot with drainage hole.",
  },
  //   {
  //     id: 13,
  //     name: "Spider Plant",
  //     category: "Plant",
  //     price: 14.0,
  //     img: "https://placehold.co/300x300?text=Spider+Plant",
  //     desc: "Produces 'babies' you can propagate easily.",
  //   },
  //   {
  //     id: 14,
  //     name: "ZZ Plant",
  //     category: "Plant",
  //     price: 26.0,
  //     img: "https://placehold.co/300x300?text=ZZ+Plant",
  //     desc: "Thrives on neglect and low light conditions.",
  //   },
  //   {
  //     id: 15,
  //     name: "Hand Rake",
  //     category: "Tool",
  //     price: 9.0,
  //     img: "https://placehold.co/300x300?text=Hand+Rake",
  //     desc: "Perfect for loosening soil and weeding.",
  //   },
  //   {
  //     id: 16,
  //     name: "Bird of Paradise",
  //     category: "Plant",
  //     price: 55.0,
  //     img: "https://placehold.co/300x300?text=Bird+of+Paradise",
  //     desc: "Exotic tropical plant with large banana-like leaves.",
  //   },

  //   // Batch 3 (Lazy Load 2)
  //   {
  //     id: 17,
  //     name: "String of Pearls",
  //     category: "Plant",
  //     price: 16.0,
  //     img: "https://placehold.co/300x300?text=String+of+Pearls",
  //     desc: "Unique trailing succulent looking like beads.",
  //   },
  //   {
  //     id: 18,
  //     name: "Garden Fork",
  //     category: "Tool",
  //     price: 35.0,
  //     img: "https://placehold.co/300x300?text=Garden+Fork",
  //     desc: "Heavy duty fork for turning soil.",
  //   },
  //   {
  //     id: 19,
  //     name: "Bamboo Palm",
  //     category: "Plant",
  //     price: 40.0,
  //     img: "https://placehold.co/300x300?text=Bamboo+Palm",
  //     desc: "Pet-friendly palm that adds a tropical feel.",
  //   },
  //   {
  //     id: 20,
  //     name: "Mist Spray Bottle",
  //     category: "Tool",
  //     price: 6.0,
  //     img: "https://placehold.co/300x300?text=Mist+Bottle",
  //     desc: "Glass spray bottle for humidity-loving plants.",
  //   },
  //   {
  //     id: 21,
  //     name: "Jade Plant",
  //     category: "Plant",
  //     price: 12.0,
  //     img: "https://placehold.co/300x300?text=Jade+Plant",
  //     desc: "Symbol of good luck and prosperity.",
  //   },
  //   {
  //     id: 22,
  //     name: "Kneeling Pad",
  //     category: "Tool",
  //     price: 15.0,
  //     img: "https://placehold.co/300x300?text=Kneeling+Pad",
  //     desc: "Thick foam pad to protect your knees.",
  //   },
  //   {
  //     id: 23,
  //     name: "Calathea",
  //     category: "Plant",
  //     price: 24.0,
  //     img: "https://placehold.co/300x300?text=Calathea",
  //     desc: "Stunning patterned leaves that move with light.",
  //   },
  //   {
  //     id: 24,
  //     name: "Soil Scoop",
  //     category: "Tool",
  //     price: 7.0,
  //     img: "https://placehold.co/300x300?text=Soil+Scoop",
  //     desc: "Deep scoop for filling pots cleanly.",
  //   },

  //   // Batch 4 (Lazy Load 3 - Final items)
  //   {
  //     id: 25,
  //     name: "Fern",
  //     category: "Plant",
  //     price: 18.0,
  //     img: "https://placehold.co/300x300?text=Boston+Fern",
  //     desc: "Lush green fronds, loves high humidity.",
  //   },
  //   {
  //     id: 26,
  //     name: "Plant Stand",
  //     category: "Tool",
  //     price: 30.0,
  //     img: "https://placehold.co/300x300?text=Plant+Stand",
  //     desc: "Wooden mid-century modern plant stand.",
  //   },
  //   {
  //     id: 27,
  //     name: "Hoya Heart",
  //     category: "Plant",
  //     price: 11.0,
  //     img: "https://placehold.co/300x300?text=Hoya",
  //     desc: "Heart-shaped succulent leaf.",
  //   },
  //   {
  //     id: 28,
  //     name: "Wheelbarrow",
  //     category: "Tool",
  //     price: 85.0,
  //     img: "https://placehold.co/300x300?text=Wheelbarrow",
  //     desc: "Essential for moving heavy garden loads.",
  //   },
  //   {
  //     id: 29,
  //     name: "Chinese Money Plant",
  //     category: "Plant",
  //     price: 20.0,
  //     img: "https://placehold.co/300x300?text=Money+Plant",
  //     desc: "Round coin-shaped leaves.",
  //   },
  //   {
  //     id: 30,
  //     name: "Seed Starter Kit",
  //     category: "Tool",
  //     price: 22.0,
  //     img: "https://placehold.co/300x300?text=Seed+Kit",
  //     desc: "Tray, dome, and pellets for starting seeds.",
  //   },
];
// ... (Your products array is above this line) ...

/* --- STATE MANAGEMENT --- */
let cart = [];
let currentProductIndex = 0;
const ITEMS_PER_BATCH = 8; // 4 cols x 2 rows

// DOM Elements
const productGrid = document.getElementById("product-grid");
const loadTrigger = document.getElementById("load-trigger");
const cartCount = document.getElementById("cart-count");
const cartItemsContainer = document.getElementById("cart-items");
const cartTotalElement = document.getElementById("cart-total");
const cartSidebar = document.getElementById("cart-modal");
const productModal = document.getElementById("product-modal");
const checkoutModal = document.getElementById("checkout-modal");
const toast = document.getElementById("toast");

/* --- 1. INITIALIZATION & LAZY LOADING --- */

// Function to create a Product Card HTML
// Function to create a Product Card HTML
function createProductCard(product) {
  const card = document.createElement("div");

  // ADD THIS LINE: Add the animation class
  card.className = "product-card fade-in";

  card.onclick = () => openProductModal(product.id);

  card.innerHTML = `
        <div class="img-wrapper">
            <img src="${product.img}" alt="${product.name}" loading="lazy">
        </div>
        <div class="card-overlay-btn">
            <i class="fas fa-plus"></i>
        </div>
        <div class="card-info">
            <h3>${product.name}</h3>
            <span class="category">${product.category}</span>
            <span class="price">$${product.price.toFixed(2)}</span>
        </div>
    `;
  return card;
}

// Function to Render a Batch of products
function loadProducts() {
  const end = currentProductIndex + ITEMS_PER_BATCH;
  const batch = products.slice(currentProductIndex, end);

  if (batch.length === 0) {
    loadTrigger.innerHTML = "<p>You've reached the end!</p>";
    observer.disconnect(); // Stop watching
    return;
  }

  batch.forEach((product) => {
    const card = createProductCard(product);
    productGrid.appendChild(card);
  });

  currentProductIndex += ITEMS_PER_BATCH;
}

// Intersection Observer for Lazy Loading
const observer = new IntersectionObserver(
  (entries) => {
    if (entries[0].isIntersecting) {
      // Add a small delay to simulate network and show off the "Loading..." text
      setTimeout(() => {
        loadProducts();
      }, 500);
    }
  },
  { rootMargin: "100px" }
); // Trigger 100px before hitting bottom

// Start observing the trigger element
observer.observe(loadTrigger);

/* --- 2. PRODUCT MODAL LOGIC --- */

let currentModalProductId = null;

function openProductModal(id) {
  const product = products.find((p) => p.id === id);
  if (!product) return;

  currentModalProductId = id;

  // Populate Modal Data
  document.getElementById("modal-img").src = product.img;
  document.getElementById("modal-title").innerText = product.name;
  document.getElementById("modal-category").innerText = product.category;
  document.getElementById("modal-desc").innerText = product.desc;
  document.getElementById("modal-price").innerText = `$${product.price.toFixed(
    2
  )}`;
  document.getElementById("modal-qty").value = 1;

  // Show Modal
  productModal.classList.add("show");
}

function closeProductModal() {
  productModal.classList.remove("show");
}

// Add to Cart from Modal
document.getElementById("add-to-cart-btn").addEventListener("click", () => {
  const qty = parseInt(document.getElementById("modal-qty").value);
  if (qty > 0 && currentModalProductId) {
    addToCart(currentModalProductId, qty);
    closeProductModal();
    showToast(`Added ${qty} item(s) to cart!`);
  }
});

/* --- 3. CART SYSTEM --- */

function addToCart(id, quantity = 1) {
  const product = products.find((p) => p.id === id);
  const existingItem = cart.find((item) => item.id === id);

  if (existingItem) {
    existingItem.qty += quantity;
  } else {
    cart.push({ ...product, qty: quantity });
  }
  updateCartUI();
}

function removeFromCart(id) {
  cart = cart.filter((item) => item.id !== id);
  updateCartUI();
}

function updateCartUI() {
  // 1. Update Badge Count
  const totalItems = cart.reduce((sum, item) => sum + item.qty, 0);
  cartCount.innerText = totalItems;

  // 2. Update List HTML
  cartItemsContainer.innerHTML = "";
  let totalPrice = 0;

  if (cart.length === 0) {
    cartItemsContainer.innerHTML =
      '<p class="empty-msg">Your cart is empty.</p>';
  } else {
    cart.forEach((item) => {
      totalPrice += item.price * item.qty;

      const itemDiv = document.createElement("div");
      itemDiv.className = "cart-item";
      itemDiv.innerHTML = `
                <img src="${
                  item.img
                }" style="width: 50px; height: 50px; object-fit: cover; border-radius: 5px;">
                <div>
                    <h4>${item.name}</h4>
                    <small>$${item.price.toFixed(2)} x ${item.qty}</small>
                    <span class="remove-item" onclick="removeFromCart(${
                      item.id
                    })">Remove</span>
                </div>
                <div>
                    <strong>$${(item.price * item.qty).toFixed(2)}</strong>
                </div>
            `;
      cartItemsContainer.appendChild(itemDiv);
    });
  }

  // 3. Update Total Price
  cartTotalElement.innerText = totalPrice.toFixed(2);
}

function toggleCart() {
  cartSidebar.classList.toggle("active");
}

// /* --- 4. CHATBOT CHECKOUT LOGIC --- */

// const chatWindow = document.getElementById("chat-window");
// const chatMessages = document.getElementById("chat-messages");
// const chatInput = document.getElementById("chat-input");
// const chatSendBtn = document.getElementById("chat-send-btn");

// let chatStep = 0; // 0: Idle, 1: Ask Email, 2: Ask Password, 3: Done
// let userData = { email: "", password: "" };

// // Toggle Chat Visibility
// function toggleChat() {
//   chatWindow.classList.toggle("active");
//   // If opening for the first time, say hello
//   if (
//     chatWindow.classList.contains("active") &&
//     chatMessages.innerHTML === ""
//   ) {
//     addBotMessage(
//       "Hi there! 👋 I can help you complete your purchase. Do you have questions or are you ready to pay?"
//     );
//   }
// }

// // Triggered by the "Buy Now" button in the Cart
// function openCheckout() {
//   if (cart.length === 0) {
//     showToast("Your cart is empty!");
//     return;
//   }

//   // Close cart sidebar
//   toggleCart();

//   // Open Chat
//   chatWindow.classList.add("active");

//   // Start Checkout Flow
//   chatMessages.innerHTML = ""; // Clear previous chat
//   chatStep = 1;

//   const total = document.getElementById("cart-total").innerText;
//   addBotMessage(`Great choice! Your total is $${total}.`);
//   setTimeout(() => {
//     addBotMessage(
//       "To proceed, please enter your <b>Email ID</b> so we can send the invoice."
//     );
//   }, 600);
// }

// // Helper to add messages to UI
// function addBotMessage(text) {
//   const msg = document.createElement("div");
//   msg.className = "message bot-msg";
//   msg.innerHTML = text;
//   chatMessages.appendChild(msg);
//   chatMessages.scrollTop = chatMessages.scrollHeight; // Auto scroll down
// }

// function addUserMessage(text) {
//   const msg = document.createElement("div");
//   msg.className = "message user-msg";
//   msg.innerText = text;
//   chatMessages.appendChild(msg);
//   chatMessages.scrollTop = chatMessages.scrollHeight;
// }

// // Handle User Input
// // Handle User Input
// function handleChatSubmit() {
//   const text = chatInput.value.trim();
//   if (!text) return;

//   // Display user's message
//   addUserMessage(text);
//   chatInput.value = "";

//   // State Machine
//   if (chatStep === 1) {
//     // Step 1: Email Validation
//     if (!text.includes("@")) {
//       setTimeout(
//         () =>
//           addBotMessage(
//             "Please enter a valid email address (e.g., name@mail.com)."
//           ),
//         500
//       );
//       return;
//     }
//     userData.email = text;
//     chatStep = 2;
//     setTimeout(() => {
//       addBotMessage("Got it! 📧");
//       addBotMessage("Please set a <b>Security Password</b> for this order.");
//       chatInput.type = "password"; // Switch to password input
//       chatInput.placeholder = "Enter password...";
//     }, 600);
//   } else if (chatStep === 2) {
//     // Step 2: Password & Payment Trigger
//     userData.password = text;
//     chatStep = 3;
//     chatInput.type = "text";
//     chatInput.placeholder = "Type your answer...";

//     setTimeout(() => {
//       addBotMessage("Processing payment...");

//       // Simulate processing delay
//       setTimeout(() => {
//         // 1. Close Chat
//         chatWindow.classList.remove("active");

//         // 2. Clear Cart
//         cart = [];
//         updateCartUI();

//         // 3. TRIGGER THE GREEN POPUP
//         showToast(`Success! Payment details sent to ${userData.email}`);

//         // 4. Reset Chat for next time
//         chatStep = 0;
//         chatMessages.innerHTML = "";
//       }, 1500);
//     }, 600);
//   } else {
//     // Default Chat
//     setTimeout(
//       () =>
//         addBotMessage(
//           "Please add items to your cart and click 'Buy Now' to start the payment process!"
//         ),
//       500
//     );
//   }
// }

/* --- 5. ROBUST CHATBOT LOGIC (Fixed) --- */

let chatStep = 0; // 0: Idle, 1: Ask Email, 2: Ask Password
let userData = { email: "", password: "" };

// We wrap this in an Event Listener to ensure HTML exists first
document.addEventListener("DOMContentLoaded", () => {
  const chatWindow = document.getElementById("chat-window");
  const chatMessages = document.getElementById("chat-messages");
  const chatInput = document.getElementById("chat-input");
  const chatSendBtn = document.getElementById("chat-send-btn");
  const chatLauncher = document.getElementById("chat-launcher");
  const closeChatBtn = document.querySelector(".close-chat");

  // 1. Open/Close Chat Logic
  window.toggleChat = function () {
    chatWindow.classList.toggle("active");
    // Intro message
    if (
      chatWindow.classList.contains("active") &&
      chatMessages.innerHTML.trim() === ""
    ) {
      addBotMessage(
        "Hi there! 👋 I'm the Green Thumb assistant. Ready to checkout?"
      );
    }
  };

  // Attach Click to Launcher if not using onclick in HTML
  if (chatLauncher) chatLauncher.addEventListener("click", toggleChat);
  if (closeChatBtn) closeChatBtn.addEventListener("click", toggleChat);

  // 2. Handle Sending Messages
  function handleChatSubmit() {
    const text = chatInput.value.trim();
    if (!text) return;

    // User Message
    addUserMessage(text);
    chatInput.value = "";

    // Process Logic
    processChatFlow(text);
  }

  // 3. Attach Event Listeners (Click & Enter Key)
  if (chatSendBtn) {
    chatSendBtn.addEventListener("click", handleChatSubmit);
  }

  if (chatInput) {
    chatInput.addEventListener("keydown", (e) => {
      if (e.key === "Enter") {
        handleChatSubmit();
      }
    });
  }

  // --- HELPER FUNCTIONS ---

  function addBotMessage(text) {
    const msg = document.createElement("div");
    msg.className = "message bot-msg";
    msg.innerHTML = text;
    chatMessages.appendChild(msg);
    chatMessages.scrollTop = chatMessages.scrollHeight;
  }

  function addUserMessage(text) {
    const msg = document.createElement("div");
    msg.className = "message user-msg";
    msg.innerText = text;
    chatMessages.appendChild(msg);
    chatMessages.scrollTop = chatMessages.scrollHeight;
  }

  function processChatFlow(text) {
    if (chatStep === 1) {
      // Step 1: Email Validation
      if (!text.includes("@")) {
        setTimeout(
          () =>
            addBotMessage("That doesn't look like a valid email. Try again?"),
          500
        );
        return;
      }
      userData.email = text;
      chatStep = 2;
      setTimeout(() => {
        addBotMessage("Got it! 📧");
        addBotMessage("Please set a <b>Security Password</b> for this order.");
        chatInput.type = "password"; // Mask input
        chatInput.placeholder = "Enter security password...";
      }, 600);
    } else if (chatStep === 2) {
      // Step 2: Password Received -> Trigger Payment
      userData.password = text;
      chatStep = 3;
      chatInput.type = "text";
      chatInput.placeholder = "Type your answer...";

      setTimeout(() => {
        addBotMessage("Verifying details...");

        setTimeout(() => {
          toggleChat(); // Close Chat

          // Reset Cart
          cart = [];
          updateCartUI();

          // TRIGGER THE GREEN TOAST
          const toast = document.getElementById("toast");
          toast.innerHTML = `<i class="fas fa-check-circle"></i> Payment details sent to ${userData.email}`;
          toast.classList.add("show");

          // Hide Toast after 4 seconds
          setTimeout(() => {
            toast.classList.remove("show");
          }, 4000);

          // Reset Chat State
          chatStep = 0;
          chatMessages.innerHTML = "";
        }, 1500);
      }, 600);
    } else {
      // Default response if not in checkout mode
      setTimeout(
        () =>
          addBotMessage(
            "Please use the 'Buy Now' button in your cart to start a purchase!"
          ),
        500
      );
    }
  }
});

// Update the Global openCheckout function to trigger the chat state
function openCheckout() {
  if (cart.length === 0) {
    // Manual toast trigger if cart empty
    const toast = document.getElementById("toast");
    toast.innerHTML = "Your cart is empty!";
    toast.classList.add("show");
    setTimeout(() => toast.classList.remove("show"), 3000);
    return;
  }

  // Close Sidebar
  document.getElementById("cart-modal").classList.remove("active");

  // Open Chat
  const chatWindow = document.getElementById("chat-window");
  chatWindow.classList.add("active");

  // Reset Chat for Checkout Flow
  const chatMessages = document.getElementById("chat-messages");
  chatMessages.innerHTML = "";

  // Start Logic
  chatStep = 1;
  const total = document.getElementById("cart-total").innerText;

  // We use a helper function defined inside the listener?
  // To keep it simple, we'll manually inject the first message here since we are outside the scope
  const msg = document.createElement("div");
  msg.className = "message bot-msg";
  msg.innerHTML = `Total: $${total}. Please enter your <b>Email ID</b> to proceed.`;
  chatMessages.appendChild(msg);
}
