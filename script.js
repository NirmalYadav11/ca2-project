

        let cart = [];

        // Add food item to cart
        function addToCart(name, price) {

            cart.push({
                name: name,
                price: price
            });

            updateCart();

        }

        // Update cart and calculate total
        function updateCart() {

            let cartItems = document.getElementById("cart-items");
            let totalElement = document.getElementById("total");

            cartItems.innerHTML = "";

            let total = 0;

            if (cart.length === 0) {

                cartItems.innerHTML =
                    '<p class="empty">Your cart is empty!</p>';

            }

            cart.forEach((item, index) => {

                total += item.price;

                let div = document.createElement("div");

                div.className = "cart-item";

                let itemName = document.createElement("span");
                itemName.textContent =
                    item.name + " - ₹" + item.price;

                let removeButton = document.createElement("button");
                removeButton.textContent = "Remove";
                removeButton.className = "remove-btn";

                removeButton.onclick = function() {
                    removeItem(index);
                };

                div.appendChild(itemName);
                div.appendChild(removeButton);

                cartItems.appendChild(div);

            });

            totalElement.textContent = total;

        }

        // Remove individual item
        function removeItem(index) {

            cart.splice(index, 1);

            updateCart();

        }

        // Clear entire cart
        function clearCart() {

            cart = [];

            updateCart();

        }
