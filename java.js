const buyModal = document.getElementById("buyModal");
      const confirmView = document.getElementById("confirmView");
      const successView = document.getElementById("successView");

      const modalName = document.getElementById("modalName");
      const modalPrice = document.getElementById("modalPrice");
      const modalQty = document.getElementById("modalQty");
      const modalTotal = document.getElementById("modalTotal");
      const successText = document.getElementById("successText");
      const boughtCountEl = document.getElementById("boughtCount");

      let currentItem = { name: "", price: 0, qty: 1 };
      let totalBought = 0;

      // ពេលចុចប៊ូតុង "ទិញឥឡូវ"
      document.querySelectorAll(".btn-buy").forEach((btn) => {
        btn.addEventListener("click", () => {
          currentItem = {
            name: btn.dataset.name,
            price: parseFloat(btn.dataset.price),
            qty: 1,
          };

          modalName.textContent = currentItem.name;
          modalPrice.textContent = `$${currentItem.price.toFixed(2)}`;
          updateModalTotal();

          confirmView.style.display = "block";
          successView.style.display = "none";
          buyModal.classList.add("show");
        });
      });

      function updateModalTotal() {
        modalQty.textContent = currentItem.qty;
        const total = currentItem.price * currentItem.qty;
        modalTotal.textContent = `$${total.toFixed(2)}`;
      }

      // ប៊ូតុង + និង -
      document.getElementById("plusBtn").addEventListener("click", () => {
        currentItem.qty += 1;
        updateModalTotal();
      });

      document.getElementById("minusBtn").addEventListener("click", () => {
        if (currentItem.qty > 1) {
          currentItem.qty -= 1;
          updateModalTotal();
        }
      });

      // ពេលចុច "បញ្ជាក់ការទិញ" -> លោតសារជោគជ័យ
      document.getElementById("confirmBtn").addEventListener("click", () => {
        const total = (currentItem.price * currentItem.qty).toFixed(2);
        totalBought += currentItem.qty;
        boughtCountEl.textContent = totalBought;

        successText.textContent = `សូមអរគុណ! អ្នកបានទិញ ${currentItem.name} ចំនួន ${currentItem.qty} សរុប $${total}។`;

        confirmView.style.display = "none";
        successView.style.display = "block";
      });

      // បិទផ្ទាំង Popup
      function closeModal() {
        buyModal.classList.remove("show");
      }

      document.getElementById("closeX").addEventListener("click", closeModal);
      document.getElementById("cancelBtn").addEventListener("click", closeModal);
      document.getElementById("okBtn").addEventListener("click", closeModal);

      buyModal.addEventListener("click", (e) => {
        if (e.target === buyModal) closeModal();
      });