const container = document.getElementById("products");
const loading = document.getElementById("loading");
fetch("https://api.escuelajs.co/api/v1/products")
    .then(response => response.json())
    .then(data => {
        loading.style.display = "none";
        container.classList.remove("hidden");
        data.forEach(product => {
            const card = document.createElement("div");
            card.className = "bg-white shadow-md rounded-lg overflow-hidden";
            const imgSrc = product.images && product.images.length > 0
                ? product.images[0]
                : "https://via.placeholder.com/300x200?text=No+Image";
            card.innerHTML = `
        <img src="${imgSrc}" class="w-full h-48 object-cover" onerror="this.src='https://via.placeholder.com/300x200?text=No+Image'" />
        <div class="p-4">
          <h2 class="font-bold text-lg mb-1">${product.title}</h2>
          <p class="text-gray-700 font-semibold mb-2">$${product.price}</p>
          <p class="text-sm text-gray-500 line-clamp-2">${product.description || "Tavsif yo‘q"}</p>
        </div>
      `;
            container.appendChild(card);
        });
    })
    .catch(error => {
        console.error("Xato:", error);
        loading.innerHTML = "<p class='text-red-500 text-center'> API dan ma'lumot olishda xato!</p>";
    });
