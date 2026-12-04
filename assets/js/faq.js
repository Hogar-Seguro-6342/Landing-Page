(() => {
  const list = document.getElementById('faq-list');
  if (!list) return;

  const input = document.getElementById('faq-search');
  const clear = document.getElementById('faq-clear');
  const count = document.getElementById('faq-count');
  const empty = document.getElementById('faq-empty');
  const filters = Array.from(document.querySelectorAll('[data-category]'));
  const items = Array.from(list.querySelectorAll('.faq__item'));
  let category = 'all';

  const normalize = (text) => {
    const map = [];
    let value = '';

    for (let index = 0; index < text.length; index += 1) {
      const chars = text[index].normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
      for (let char = 0; char < chars.length; char += 1) {
        value += chars[char];
        map.push(index);
      }
    }

    return { value, map };
  };

  const removeMarks = (root) => {
    root.querySelectorAll('mark').forEach((mark) => {
      mark.replaceWith(document.createTextNode(mark.textContent));
    });
    root.normalize();
  };

  const markMatches = (root, query) => {
    if (!query) return;

    const nodes = [];
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);

    while (walker.nextNode()) {
      const node = walker.currentNode;
      if (node.parentElement.closest('script, style, mark')) continue;
      if (normalize(node.nodeValue).value.includes(query)) nodes.push(node);
    }

    nodes.forEach((node) => {
      const text = node.nodeValue;
      const { value, map } = normalize(text);
      const ranges = [];
      let start = value.indexOf(query);

      while (start !== -1) {
        ranges.push([map[start], map[start + query.length - 1] + 1]);
        start = value.indexOf(query, start + query.length);
      }

      if (!ranges.length) return;

      const fragment = document.createDocumentFragment();
      let last = 0;

      ranges.forEach(([from, to]) => {
        if (from > last) fragment.append(text.slice(last, from));
        const mark = document.createElement('mark');
        mark.textContent = text.slice(from, to);
        fragment.append(mark);
        last = to;
      });

      fragment.append(text.slice(last));
      node.replaceWith(fragment);
    });
  };

  const applyFilters = () => {
    const query = normalize(input.value.trim()).value;
    let visible = 0;

    items.forEach((item) => {
      removeMarks(item);
      const inCategory = category === 'all' || item.dataset.category === category;
      const matches = inCategory && (!query || normalize(item.textContent).value.includes(query));
      item.hidden = !matches;

      if (matches) {
        visible += 1;
        markMatches(item, query);
      }
    });

    empty.hidden = visible !== 0;
    clear.hidden = !input.value;

    if (query) {
      count.textContent = `${visible} ${visible === 1 ? 'resultado' : 'resultados'}`;
      count.hidden = false;
    } else {
      count.textContent = '';
      count.hidden = true;
    }
  };

  filters.forEach((filter) => {
    filter.addEventListener('click', () => {
      category = filter.dataset.category;
      filters.forEach((item) => {
        const active = item === filter;
        item.classList.toggle('is-active', active);
        item.setAttribute('aria-pressed', String(active));
      });
      applyFilters();
    });
  });

  input.addEventListener('input', applyFilters);

  clear.addEventListener('click', () => {
    input.value = '';
    applyFilters();
    input.focus();
  });

  applyFilters();
})();
