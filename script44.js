const tieBtn = document.getElementById('tieBtn');
    const previewBtn = document.getElementById('previewBtn');
    const sname = document.getElementById('sname');
    const message = document.getElementById('message');
    const phoneInput = document.getElementById('phone');
    const modal = document.getElementById('modal');
    const modalTitle = document.getElementById('modalTitle');
    const modalMsg = document.getElementById('modalMsg');
    const closeModal = document.getElementById('closeModal');

    tieBtn.addEventListener('click', () => {
      const name = sname.value.trim() || "Sister";
      const msg = message.value.trim() || "Wishing you a Happy Raksha Bandhan 🎉!";
      const phone = phoneInput.value.trim();

      if (!/^\d{10,15}$/.test(phone)) {
        alert("Please enter a valid WhatsApp number with country code (e.g., 919876543210).");
        return;
      }

      // Create the link to the second page with URL parameters
      const wishPageLink = `https://sravan747.github.io/rakhiwish/?name=${encodeURIComponent(name)}&msg=${encodeURIComponent(msg)}`;

      // WhatsApp message including the link
      const whatsappMsg = `Hey ${name}!\n\n\nCheck your Raksha Bandhan wishes here: ${wishPageLink}`;

      const whatsappURL = `https://wa.me/${phone}?text=${encodeURIComponent(whatsappMsg)}`;

      modal.style.display = 'flex';
      modalTitle.textContent = `Rakhi tied to ${name} 🎉`;
      modalMsg.textContent = msg;

      setTimeout(() => {
        window.open(whatsappURL, '_blank');
      }, 1000);
    });

    closeModal.addEventListener('click', () => {
      modal.style.display = 'none';
    });

    previewBtn.addEventListener('click', () => {
      const name = sname.value.trim() || "Sister";
      const msg = message.value.trim() || "Wishing you a Happy Raksha Bandhan 🎉!";

      modal.style.display = 'flex';
      modalTitle.textContent = `Preview for ${name}`;
      modalMsg.textContent = msg;
    });