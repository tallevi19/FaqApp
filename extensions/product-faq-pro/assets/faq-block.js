(async function () {
  const roots = document.querySelectorAll('.pfp-faq-root');
  for (const root of roots) {
    const endpoint = root.dataset.endpoint;
    const shop = root.dataset.shop;
    const productGid = root.dataset.productGid;
    const allowMultiple = root.dataset.allowMultiple === 'true';
    const openFirst = root.dataset.openFirst === 'true';

    try {
      const res = await fetch(`${endpoint}?shop=${encodeURIComponent(shop)}&productGid=${encodeURIComponent(productGid)}`);
      const data = await res.json();
      if (!data.faqs || data.faqs.length === 0) return;

      const wrap = document.createElement('section');
      wrap.className = 'pfp-faq';
      wrap.innerHTML = `<h2 style="text-align:${root.dataset.headingAlignment}">${root.dataset.heading || 'Frequently Asked Questions'}</h2>`;

      data.faqs.forEach((faq, idx) => {
        const item = document.createElement('article');
        item.className = 'pfp-faq-item';
        item.innerHTML = `<button class="pfp-faq-q" aria-expanded="false">${faq.question}</button><div class="pfp-faq-a">${faq.answerHtml}</div>`;
        const q = item.querySelector('.pfp-faq-q');
        q.addEventListener('click', () => {
          if (!allowMultiple) wrap.querySelectorAll('.pfp-faq-item').forEach((i) => i.classList.remove('open'));
          item.classList.toggle('open');
        });
        if (openFirst && idx === 0) item.classList.add('open');
        wrap.appendChild(item);
      });

      if (data.showBranding && root.dataset.showBranding === 'true') {
        const brand = document.createElement('small');
        brand.textContent = 'Powered by Product FAQ Pro';
        wrap.appendChild(brand);
      }

      root.appendChild(wrap);
    } catch (e) {
      console.error('FAQ block failed', e);
    }
  }
})();
