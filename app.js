/**
 * PC Builder - Build a PC & Find a Laptop
 * Author: Dipak Chakraborty
 * WhatsApp: 918420361178
 */

(function () {
  'use strict';

  // -------------------------
  // CONFIG
  // -------------------------
  const WHATSAPP_NUMBER = '918420361178';

  function waLink(message) {
    return 'https://wa.me/' + WHATSAPP_NUMBER + '?text=' + encodeURIComponent(message);
  }

  function formatINR(amount) {
    const num = Number(amount);
    if (!isFinite(num)) return '₹0';
    return '₹' + num.toLocaleString('en-IN');
  }

  function escapeHTML(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  // -------------------------
  // PC COMPONENT DATA (Indian market estimates)
  // -------------------------
  // platform: determines motherboard/RAM compatibility
  // platforms: 'am4', 'am5', 'lga1700'
  const PC_DATA = {
    cpu: [
      {
        id: 'i3-12100f',
        name: 'Intel Core i3-12100F',
        price: 7200,
        platform: 'lga1700',
        ramType: 'ddr4',
        hasIGPU: false,
        desc: '4 cores. Good for home, office, and everyday use.',
        tag: 'Budget'
      },
      {
        id: 'r5-5600',
        name: 'AMD Ryzen 5 5600',
        price: 11800,
        platform: 'am4',
        ramType: 'ddr4',
        hasIGPU: false,
        desc: '6 cores. A popular value pick for gaming and multitasking.',
        tag: 'Value pick'
      },
      {
        id: 'i5-12400f',
        name: 'Intel Core i5-12400F',
        price: 11800,
        platform: 'lga1700',
        ramType: 'ddr4',
        hasIGPU: false,
        desc: '6 cores. Smooth for work, study, and 1080p gaming.',
        tag: 'Value pick'
      },
      {
        id: 'r5-7600',
        name: 'AMD Ryzen 5 7600',
        price: 18500,
        platform: 'am5',
        ramType: 'ddr5',
        hasIGPU: true,
        desc: '6 cores, modern platform. Fast now and ready for upgrades.',
        tag: 'Modern'
      },
      {
        id: 'i5-14400f',
        name: 'Intel Core i5-14400F',
        price: 19500,
        platform: 'lga1700',
        ramType: 'ddr4',
        hasIGPU: false,
        desc: '10 cores. Great mix of work performance and gaming.',
        tag: 'All-rounder'
      },
      {
        id: 'r7-7700',
        name: 'AMD Ryzen 7 7700',
        price: 26500,
        platform: 'am5',
        ramType: 'ddr5',
        hasIGPU: true,
        desc: '8 cores. For video editing, heavy multitasking, and serious work.',
        tag: 'Creator'
      }
    ],
    gpu: [
      {
        id: 'igpu',
        name: 'No separate graphics card (use built-in graphics)',
        price: 0,
        desc: 'Good for office work, study, browsing, and movies. Not for gaming. Only available with processors that have built-in graphics.',
        tag: 'Office only',
        requiresIGPU: true
      },
      {
        id: 'arc-a380',
        name: 'Intel Arc A380 6GB',
        price: 9500,
        desc: 'Entry-level gaming and smooth media. A budget-friendly starter card.',
        tag: 'Entry'
      },
      {
        id: 'rx-6600',
        name: 'AMD Radeon RX 6600 8GB',
        price: 18500,
        desc: 'Excellent 1080p gaming value. Handles most popular games well.',
        tag: '1080p value'
      },
      {
        id: 'rtx-3050',
        name: 'NVIDIA RTX 3050 6GB',
        price: 17500,
        desc: 'Reliable 1080p gaming with NVIDIA features like DLSS.',
        tag: '1080p'
      },
      {
        id: 'rtx-4060',
        name: 'NVIDIA RTX 4060 8GB',
        price: 28500,
        desc: 'Very popular for smooth 1080p gaming. Good power efficiency.',
        tag: 'Sweet spot'
      },
      {
        id: 'rtx-4060ti',
        name: 'NVIDIA RTX 4060 Ti 8GB',
        price: 38500,
        desc: 'Strong 1080p and comfortable 1440p gaming.',
        tag: '1440p'
      },
      {
        id: 'rtx-4070s',
        name: 'NVIDIA RTX 4070 Super 12GB',
        price: 57000,
        desc: 'High-performance 1440p gaming and great for creative work.',
        tag: 'High-end'
      }
    ],
    ram: [
      {
        id: 'ddr4-8',
        name: '8GB DDR4 (1x8GB)',
        price: 2200,
        type: 'ddr4',
        desc: 'Basic. Okay for light office use. Upgrading to 16GB is recommended.',
        tag: 'Basic'
      },
      {
        id: 'ddr4-16',
        name: '16GB DDR4 (2x8GB)',
        price: 4200,
        type: 'ddr4',
        desc: 'The sweet spot for most people. Smooth multitasking and gaming.',
        tag: 'Recommended'
      },
      {
        id: 'ddr4-32',
        name: '32GB DDR4 (2x16GB)',
        price: 7500,
        type: 'ddr4',
        desc: 'For heavy multitasking, editing, and demanding workloads.',
        tag: 'Pro'
      },
      {
        id: 'ddr5-16',
        name: '16GB DDR5 (1x16GB)',
        price: 4800,
        type: 'ddr5',
        desc: 'Modern memory for newer platforms. Good starting point.',
        tag: 'Modern'
      },
      {
        id: 'ddr5-32',
        name: '32GB DDR5 (2x16GB)',
        price: 9800,
        type: 'ddr5',
        desc: 'Fast and roomy. Great for gaming, editing, and future-proofing.',
        tag: 'Recommended'
      }
    ],
    storage: [
      {
        id: '500-nvme',
        name: '500GB NVMe SSD',
        price: 3200,
        desc: 'Enough for Windows and essential apps. Good for tight budgets.',
        tag: 'Starter'
      },
      {
        id: '1tb-nvme',
        name: '1TB NVMe SSD',
        price: 5800,
        desc: 'Comfortable space for apps, games, and files. Best for most users.',
        tag: 'Recommended'
      },
      {
        id: '2tb-nvme',
        name: '2TB NVMe SSD',
        price: 10500,
        desc: 'Plenty of room for large games, media, and projects.',
        tag: 'Spacious'
      }
    ],
    motherboard: [
      {
        id: 'h610m',
        name: 'H610M Motherboard (Intel LGA1700, DDR4)',
        price: 6200,
        platform: 'lga1700',
        ramType: 'ddr4',
        desc: 'Basic and reliable board for Intel 12th/14th Gen builds.',
        tag: 'Basic'
      },
      {
        id: 'b660m',
        name: 'B660M Motherboard (Intel LGA1700, DDR4)',
        price: 10500,
        platform: 'lga1700',
        ramType: 'ddr4',
        desc: 'Better features and connectivity for Intel builds.',
        tag: 'Better'
      },
      {
        id: 'a520m',
        name: 'A520M Motherboard (AMD AM4, DDR4)',
        price: 5200,
        platform: 'am4',
        ramType: 'ddr4',
        desc: 'Budget-friendly board for AMD Ryzen 5000 series.',
        tag: 'Budget'
      },
      {
        id: 'b550m',
        name: 'B550M Motherboard (AMD AM4, DDR4)',
        price: 9500,
        platform: 'am4',
        ramType: 'ddr4',
        desc: 'Popular AM4 board with good features and upgrade room.',
        tag: 'Popular'
      },
      {
        id: 'b650m',
        name: 'B650M Motherboard (AMD AM5, DDR5)',
        price: 14500,
        platform: 'am5',
        ramType: 'ddr5',
        desc: 'Modern AM5 board for Ryzen 7000 series. Built for the future.',
        tag: 'Modern'
      }
    ],
    psu: [
      {
        id: '450w',
        name: '450W 80+ Bronze Power Supply',
        price: 2800,
        watt: 450,
        desc: 'For basic builds without a heavy graphics card.',
        tag: 'Basic'
      },
      {
        id: '550w',
        name: '550W 80+ Bronze Power Supply',
        price: 3800,
        watt: 550,
        desc: 'Good for budget gaming builds (like RX 6600 / RTX 3050).',
        tag: 'Value'
      },
      {
        id: '650w',
        name: '650W 80+ Bronze Power Supply',
        price: 5200,
        watt: 650,
        desc: 'Safe choice for mid-range builds like RTX 4060 / 4060 Ti.',
        tag: 'Recommended'
      },
      {
        id: '750w',
        name: '750W 80+ Bronze Power Supply',
        price: 7000,
        watt: 750,
        desc: 'Headroom for powerful builds like RTX 4070 Super.',
        tag: 'High-end'
      }
    ],
    case: [
      {
        id: 'basic',
        name: 'Basic Cabinet',
        price: 2200,
        desc: 'Simple, functional cabinet. Does the job.',
        tag: 'Basic'
      },
      {
        id: 'airflow',
        name: 'Airflow Cabinet (with 3 fans)',
        price: 3800,
        desc: 'Better airflow to keep your PC cool. Good value.',
        tag: 'Recommended'
      },
      {
        id: 'premium',
        name: 'Premium Airflow Cabinet',
        price: 6200,
        desc: 'Roomy, good-looking, and built for better cooling.',
        tag: 'Premium'
      }
    ]
  };

  // Preset builds (ids map to PC_DATA)
  const PRESETS = {
    everyday: {
      cpu: 'i3-12100f',
      gpu: 'arc-a380',
      ram: 'ddr4-8',
      storage: '500-nvme',
      motherboard: 'h610m',
      psu: '450w',
      case: 'basic'
    },
    student: {
      cpu: 'i5-12400f',
      gpu: 'arc-a380',
      ram: 'ddr4-16',
      storage: '500-nvme',
      motherboard: 'h610m',
      psu: '450w',
      case: 'basic'
    },
    gaming1080: {
      cpu: 'r5-5600',
      gpu: 'rtx-4060',
      ram: 'ddr4-16',
      storage: '1tb-nvme',
      motherboard: 'b550m',
      psu: '650w',
      case: 'airflow'
    },
    gaming1440: {
      cpu: 'r5-7600',
      gpu: 'rtx-4070s',
      ram: 'ddr5-32',
      storage: '1tb-nvme',
      motherboard: 'b650m',
      psu: '750w',
      case: 'premium'
    },
    creator: {
      cpu: 'r7-7700',
      gpu: 'rtx-4060ti',
      ram: 'ddr5-32',
      storage: '2tb-nvme',
      motherboard: 'b650m',
      psu: '650w',
      case: 'airflow'
    }
  };

  // -------------------------
  // LAPTOP CONFIGURATOR DATA
  // -------------------------
  // Base prices are INR estimates for common India-market configs.
  // A live USD/INR rate is fetched to adjust estimates for market movement.
  const LAPTOP_CONFIG = {
    brands: [
      { id: 'hp', name: 'HP' },
      { id: 'dell', name: 'Dell' },
      { id: 'lenovo', name: 'Lenovo' },
      { id: 'asus', name: 'ASUS' },
      { id: 'acer', name: 'Acer' }
    ],
    cpus: [
      { id: 'i3', name: 'Intel Core i3', tier: 'basic' },
      { id: 'r3', name: 'AMD Ryzen 3', tier: 'basic' },
      { id: 'i5', name: 'Intel Core i5', tier: 'mid' },
      { id: 'r5', name: 'AMD Ryzen 5', tier: 'mid' },
      { id: 'i7', name: 'Intel Core i7', tier: 'high' },
      { id: 'r7', name: 'AMD Ryzen 7', tier: 'high' }
    ],
    rams: [
      { id: '8', name: '8GB', gb: 8 },
      { id: '16', name: '16GB', gb: 16 },
      { id: '32', name: '32GB', gb: 32 }
    ],
    storages: [
      { id: '512', name: '512GB SSD', gb: 512 },
      { id: '1tb', name: '1TB SSD', gb: 1024 }
    ],
    // Base price (INR) by CPU tier for 8GB/512GB.
    baseByTier: {
      basic: 34000,
      mid: 52000,
      high: 76000
    },
    brandAdjust: {
      hp: 1000,
      dell: 2000,
      lenovo: 1500,
      asus: 1500,
      acer: 0
    },
    ramAdjust: {
      '8': 0,
      '16': 6000,
      '32': 16000
    },
    storageAdjust: {
      '512': 0,
      '1tb': 5000
    }
  };

  // Live market rate state (USD->INR). Used to gently adjust estimates.
  const marketState = {
    usdInr: null,
    baseUsdInr: 86, // reference baseline
    lastUpdated: null,
    source: 'estimated (live rate unavailable)',
    live: false
  };

  // -------------------------
  // STATE
  // -------------------------
  const state = {
    preset: 'everyday',
    selections: {
      cpu: null,
      gpu: null,
      ram: null,
      storage: null,
      motherboard: null,
      psu: null,
      case: null
    },
    laptop: {
      brand: 'hp',
      cpu: 'i5',
      ram: '16',
      storage: '512',
      use: 'Office / work from home'
    }
  };

  function marketFactor() {
    if (!marketState.usdInr || !marketState.baseUsdInr) return 1;
    // Use live USD/INR movement as a gentle market-adjustment signal.
    // 40% weight keeps estimates realistic while still responding to live changes.
    const ratio = marketState.usdInr / marketState.baseUsdInr;
    const factor = 1 + (ratio - 1) * 0.4;
    // Clamp to avoid extreme swings from bad data.
    return Math.min(1.12, Math.max(0.92, factor));
  }

  function adjustedPrice(basePrice) {
    const n = Number(basePrice) || 0;
    if (n === 0) return 0;
    return Math.round((n * marketFactor()) / 50) * 50;
  }

  function formatAdjustedINR(basePrice) {
    return formatINR(adjustedPrice(basePrice));
  }

  // -------------------------
  // DOM HELPERS
  // -------------------------
  function $(id) { return document.getElementById(id); }

  function getItem(category, id) {
    return (PC_DATA[category] || []).find(function (item) { return item.id === id; }) || null;
  }

  function getSelected(category) {
    return getItem(category, state.selections[category]);
  }

  function getSelectedCPU() {
    return getSelected('cpu');
  }

  // -------------------------
  // COMPATIBILITY
  // -------------------------
  function isRamCompatible(ramItem, cpu) {
    if (!cpu) return true;
    return ramItem.type === cpu.ramType;
  }

  function isMotherboardCompatible(mbItem, cpu) {
    if (!cpu) return true;
    return mbItem.platform === cpu.platform && mbItem.ramType === cpu.ramType;
  }

  function getCompatibleOptions(category) {
    const cpu = getSelectedCPU();
    const items = PC_DATA[category] || [];
    if (category === 'ram') {
      return items.filter(function (item) { return isRamCompatible(item, cpu); });
    }
    if (category === 'motherboard') {
      return items.filter(function (item) { return isMotherboardCompatible(item, cpu); });
    }
    if (category === 'gpu') {
      return items.filter(function (item) {
        if (item.hidden) return false;
        if (item.requiresIGPU) return !!(cpu && cpu.hasIGPU);
        return true;
      });
    }
    return items;
  }

  function ensureCompatibleSelections() {
    const cpu = getSelectedCPU();
    if (!cpu) return;

    // RAM
    const ram = getSelected('ram');
    if (!ram || !isRamCompatible(ram, cpu)) {
      const compatible = getCompatibleOptions('ram');
      // pick a sensible default (16GB preferred)
      const preferred = compatible.find(function (r) { return r.id.indexOf('16') !== -1; }) || compatible[0];
      state.selections.ram = preferred ? preferred.id : null;
    }

    // Motherboard
    const mb = getSelected('motherboard');
    if (!mb || !isMotherboardCompatible(mb, cpu)) {
      const compatible = getCompatibleOptions('motherboard');
      // prefer B-series
      const preferred = compatible.find(function (m) { return m.id.indexOf('b550') !== -1 || m.id.indexOf('b660') !== -1 || m.id.indexOf('b650') !== -1; }) || compatible[0];
      state.selections.motherboard = preferred ? preferred.id : null;
    }

    // GPU (integrated option only when CPU supports it)
    const gpu = getSelected('gpu');
    if (gpu && gpu.requiresIGPU && !cpu.hasIGPU) {
      const compatibleGpu = getCompatibleOptions('gpu');
      const fallback = compatibleGpu.find(function (g) { return g.id === 'rtx-4060'; }) || compatibleGpu.find(function (g) { return !g.requiresIGPU; }) || compatibleGpu[0];
      state.selections.gpu = fallback ? fallback.id : null;
    }
  }

  // -------------------------
  // RENDER: PC BUILDER
  // -------------------------
  const CATEGORY_META = {
    cpu: { label: 'Processor', icon: '🧠' },
    gpu: { label: 'Graphics Card', icon: '🎮' },
    ram: { label: 'RAM', icon: '⚡' },
    storage: { label: 'Storage', icon: '📦' },
    motherboard: { label: 'Motherboard', icon: '🔌' },
    psu: { label: 'Power Supply', icon: '🔋' },
    case: { label: 'Cabinet', icon: '🖥️' }
  };

  function renderCategory(category) {
    const container = $('options-' + category);
    if (!container) return;

    const items = getCompatibleOptions(category);
    const selectedId = state.selections[category];

    container.innerHTML = items.map(function (item) {
      const isSelected = item.id === selectedId;
      const tagHtml = item.tag ? '<span class="option-tag' + (isSelected ? ' option-tag-selected' : '') + '">' + escapeHTML(item.tag) + '</span>' : '';
      return (
        '<button type="button" class="option-card' + (isSelected ? ' selected' : '') + '" data-category="' + escapeHTML(category) + '" data-id="' + escapeHTML(item.id) + '" aria-pressed="' + (isSelected ? 'true' : 'false') + '">' +
          '<div class="option-top">' +
            '<span class="option-name">' + escapeHTML(item.name) + '</span>' +
            '<span class="option-price">' + formatAdjustedINR(item.price) + '<span class="price-asterisk">*</span></span>' +
          '</div>' +
          '<p class="option-desc">' + escapeHTML(item.desc) + '</p>' +
          '<div class="option-footer">' +
            tagHtml +
            '<span class="option-check" aria-hidden="true">' + (isSelected ? 
              '<svg width="18" height="18" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="9" fill="#1a6b52"/><path d="m8 12 3 3 5-6" stroke="#fff" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>' :
              '<svg width="18" height="18" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="8.5" stroke="#CFC8BC"/></svg>'
            ) + '</span>' +
          '</div>' +
        '</button>'
      );
    }).join('');
  }

  function renderAllCategories() {
    ['cpu', 'gpu', 'ram', 'storage', 'motherboard', 'psu', 'case'].forEach(renderCategory);
  }

  function calculateTotal() {
    var total = 0;
    ['cpu', 'gpu', 'ram', 'storage', 'motherboard', 'psu', 'case'].forEach(function (cat) {
      var item = getSelected(cat);
      if (item) total += adjustedPrice(item.price);
    });
    return total;
  }

  function renderSummary() {
    var linesContainer = $('summaryLines');
    var totalEl = $('summaryTotal');
    if (!linesContainer || !totalEl) return;

    var categories = ['cpu', 'gpu', 'ram', 'storage', 'motherboard', 'psu', 'case'];
    linesContainer.innerHTML = categories.map(function (cat) {
      var item = getSelected(cat);
      var meta = CATEGORY_META[cat];
      var value = item ? escapeHTML(item.name) : '<span class="muted">Not selected</span>';
      var price = item ? formatAdjustedINR(item.price) : '';
      return (
        '<div class="summary-line">' +
          '<span class="summary-line-label">' + meta.icon + ' ' + meta.label + '</span>' +
          '<span class="summary-line-value">' + value + '</span>' +
          '<span class="summary-line-price">' + price + '</span>' +
        '</div>'
      );
    }).join('');

    totalEl.textContent = formatINR(calculateTotal());
  }

  function renderBuilder() {
    ensureCompatibleSelections();
    renderAllCategories();
    renderSummary();
  }

  // -------------------------
  // PRESETS & INTERACTIONS
  // -------------------------
  function applyPreset(presetKey) {
    var preset = PRESETS[presetKey];
    if (!preset) return;
    state.preset = presetKey;
    state.selections.cpu = preset.cpu;
    state.selections.gpu = preset.gpu;
    state.selections.ram = preset.ram;
    state.selections.storage = preset.storage;
    state.selections.motherboard = preset.motherboard;
    state.selections.psu = preset.psu;
    state.selections.case = preset.case;
    ensureCompatibleSelections();
    renderBuilder();
    syncPresetChips();
  }

  function syncPresetChips() {
    var chips = document.querySelectorAll('#purposeChips .chip');
    chips.forEach(function (chip) {
      var isActive = chip.getAttribute('data-preset') === state.preset;
      chip.classList.toggle('active', isActive);
      chip.setAttribute('aria-pressed', isActive ? 'true' : 'false');
    });
  }

  function handleOptionClick(e) {
    var btn = e.target.closest('.option-card');
    if (!btn) return;
    var category = btn.getAttribute('data-category');
    var id = btn.getAttribute('data-id');
    if (!category || !id) return;
    if (!PC_DATA[category]) return;

    state.selections[category] = id;

    // When CPU changes, re-validate dependent selections
    if (category === 'cpu') {
      ensureCompatibleSelections();
      // Clear preset highlight because user customized
      state.preset = null;
      syncPresetChips();
      renderBuilder();
      return;
    }

    // Any manual change breaks the "preset" label (softly)
    // but keep it simple: if it no longer matches preset, unhighlight
    if (state.preset && !matchesPreset(state.preset)) {
      state.preset = null;
      syncPresetChips();
    }

    renderBuilder();
  }

  function matchesPreset(presetKey) {
    var preset = PRESETS[presetKey];
    if (!preset) return false;
    return ['cpu','gpu','ram','storage','motherboard','psu','case'].every(function (k) {
      return state.selections[k] === preset[k];
    });
  }

  function buildWhatsAppMessage() {
    var cpu = getSelected('cpu');
    var gpu = getSelected('gpu');
    var ram = getSelected('ram');
    var storage = getSelected('storage');
    var mb = getSelected('motherboard');
    var psu = getSelected('psu');
    var pcCase = getSelected('case');
    var total = calculateTotal();

    var lines = [];
    lines.push('Hi Dipak, I visited PC Builder and I want a quote for this PC build:');
    lines.push('');
    lines.push('Processor: ' + (cpu ? cpu.name + ' (' + formatAdjustedINR(cpu.price) + ')' : 'Not selected'));
    lines.push('Graphics Card: ' + (gpu ? gpu.name + ' (' + formatAdjustedINR(gpu.price) + ')' : 'Not selected'));
    lines.push('RAM: ' + (ram ? ram.name + ' (' + formatAdjustedINR(ram.price) + ')' : 'Not selected'));
    lines.push('Storage: ' + (storage ? storage.name + ' (' + formatAdjustedINR(storage.price) + ')' : 'Not selected'));
    lines.push('Motherboard: ' + (mb ? mb.name + ' (' + formatAdjustedINR(mb.price) + ')' : 'Not selected'));
    lines.push('Power Supply: ' + (psu ? psu.name + ' (' + formatAdjustedINR(psu.price) + ')' : 'Not selected'));
    lines.push('Cabinet: ' + (pcCase ? pcCase.name + ' (' + formatAdjustedINR(pcCase.price) + ')' : 'Not selected'));
    lines.push('');
    lines.push('Estimated total (subject to change): ' + formatINR(total));
    lines.push('Price note: Live market rates may change final pricing.');
    lines.push('');
    lines.push('Please confirm the latest price and availability. My name is: ');

    return lines.join('\n');
  }

  // -------------------------
  // LAPTOP CONFIGURATOR
  // -------------------------
  function getLaptopBrand() {
    return LAPTOP_CONFIG.brands.find(function (b) { return b.id === state.laptop.brand; }) || LAPTOP_CONFIG.brands[0];
  }
  function getLaptopCpu() {
    return LAPTOP_CONFIG.cpus.find(function (c) { return c.id === state.laptop.cpu; }) || LAPTOP_CONFIG.cpus[2];
  }
  function getLaptopRam() {
    return LAPTOP_CONFIG.rams.find(function (r) { return r.id === state.laptop.ram; }) || LAPTOP_CONFIG.rams[1];
  }
  function getLaptopStorage() {
    return LAPTOP_CONFIG.storages.find(function (s) { return s.id === state.laptop.storage; }) || LAPTOP_CONFIG.storages[0];
  }

  function calculateLaptopBasePrice() {
    var brand = getLaptopBrand();
    var cpu = getLaptopCpu();
    var ram = getLaptopRam();
    var storage = getLaptopStorage();
    var base = LAPTOP_CONFIG.baseByTier[cpu.tier] || 0;
    base += (LAPTOP_CONFIG.brandAdjust[brand.id] || 0);
    base += (LAPTOP_CONFIG.ramAdjust[ram.id] || 0);
    base += (LAPTOP_CONFIG.storageAdjust[storage.id] || 0);
    return base;
  }

  function calculateLaptopPrice() {
    return adjustedPrice(calculateLaptopBasePrice());
  }

  function renderLaptopQuote() {
    var brand = getLaptopBrand();
    var cpu = getLaptopCpu();
    var ram = getLaptopRam();
    var storage = getLaptopStorage();
    var priceEl = $('laptopQuotePrice');
    var brandEl = $('laptopQuoteBrand');
    var cpuEl = $('laptopQuoteCpu');
    var ramEl = $('laptopQuoteRam');
    var storageEl = $('laptopQuoteStorage');
    var useEl = $('laptopQuoteUse');
    var noteEl = $('laptopPriceNote');

    if (brandEl) brandEl.textContent = brand.name;
    if (cpuEl) cpuEl.textContent = cpu.name;
    if (ramEl) ramEl.textContent = ram.name;
    if (storageEl) storageEl.textContent = storage.name;
    if (useEl) useEl.textContent = state.laptop.use;
    if (priceEl) priceEl.textContent = formatINR(calculateLaptopPrice());
    if (noteEl) {
      noteEl.innerHTML = '* Estimated price based on current Indian market trends. <strong>Prices are subject to change</strong> depending on availability, offers, city, and live market rates. I’ll confirm the latest price on WhatsApp.';
    }
  }

  function readLaptopForm() {
    var brand = $('laptopBrand');
    var cpu = $('laptopCpu');
    var ram = $('laptopRam');
    var storage = $('laptopStorage');
    var use = $('laptopUse');
    state.laptop.brand = brand ? brand.value : state.laptop.brand;
    state.laptop.cpu = cpu ? cpu.value : state.laptop.cpu;
    state.laptop.ram = ram ? ram.value : state.laptop.ram;
    state.laptop.storage = storage ? storage.value : state.laptop.storage;
    state.laptop.use = use ? use.value : state.laptop.use;
  }

  function buildLaptopWhatsAppMessage() {
    var brand = getLaptopBrand();
    var cpu = getLaptopCpu();
    var ram = getLaptopRam();
    var storage = getLaptopStorage();
    var price = calculateLaptopPrice();

    var lines = [];
    lines.push('Hi Dipak, I visited PC Builder and I want a quote for this laptop:');
    lines.push('');
    lines.push('Brand: ' + brand.name);
    lines.push('Processor: ' + cpu.name);
    lines.push('RAM: ' + ram.name);
    lines.push('Storage: ' + storage.name);
    lines.push('Use: ' + state.laptop.use);
    lines.push('');
    lines.push('Estimated price shown on website: ' + formatINR(price) + ' (subject to change)');
    lines.push('');
    lines.push('Please confirm the latest price, available models, and best deal. My name is: ');
    return lines.join('\n');
  }

  // -------------------------
  // ENQUIRY FORM
  // -------------------------
  function handleEnquirySubmit(e) {
    e.preventDefault();
    var nameEl = $('custName');
    var needEl = $('needType');
    var usageEl = $('usage');
    var budgetEl = $('budget');
    var extraEl = $('extra');
    var errorEl = $('formError');

    var name = (nameEl.value || '').trim();
    var need = needEl.value;
    var usage = usageEl.value;
    var budget = budgetEl.value;
    var extra = (extraEl.value || '').trim();

    if (!name) {
      errorEl.textContent = 'Please enter your name so I know what to call you.';
      nameEl.focus();
      return;
    }
    if (name.length < 2) {
      errorEl.textContent = 'Please enter a full name.';
      nameEl.focus();
      return;
    }

    errorEl.textContent = '';

    var lines = [];
    lines.push('Hi Dipak, I visited PC Builder and I need help choosing a computer.');
    lines.push('');
    lines.push('Name: ' + name);
    lines.push('Looking for: ' + need);
    lines.push('Use: ' + usage);
    lines.push('Budget: ' + budget);
    if (extra) {
      lines.push('Extra details: ' + extra);
    }
    lines.push('');
    lines.push('Please suggest the best option for me.');

    var url = waLink(lines.join('\n'));
    window.open(url, '_blank', 'noopener');
  }

  // -------------------------
  // THEME (DARK / LIGHT)
  // -------------------------
  function getStoredTheme() {
    try {
      var stored = localStorage.getItem('pcbuilder-theme');
      return (stored === 'light' || stored === 'dark') ? stored : null;
    } catch (e) {
      return null;
    }
  }

  function applyTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);

    var meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', theme === 'dark' ? '#0F1513' : '#1a6b52');

    var btn = $('themeToggle');
    if (btn) {
      var next = theme === 'dark' ? 'light' : 'dark';
      btn.setAttribute('aria-label', 'Switch to ' + next + ' mode');
      btn.setAttribute('title', 'Switch to ' + next + ' mode');
      btn.setAttribute('aria-pressed', theme === 'dark' ? 'true' : 'false');
    }
  }

  function setupTheme() {
    var media = window.matchMedia ? window.matchMedia('(prefers-color-scheme: dark)') : null;
    var saved = getStoredTheme();
    applyTheme(saved || (media && media.matches ? 'dark' : 'light'));

    var btn = $('themeToggle');
    if (btn) {
      btn.addEventListener('click', function () {
        var current = document.documentElement.getAttribute('data-theme');
        var next = current === 'dark' ? 'light' : 'dark';
        applyTheme(next);
        try { localStorage.setItem('pcbuilder-theme', next); } catch (e) {}
      });
    }

    if (media) {
      var onSystemThemeChange = function (e) {
        if (!getStoredTheme()) applyTheme(e.matches ? 'dark' : 'light');
      };
      if (media.addEventListener) media.addEventListener('change', onSystemThemeChange);
      else if (media.addListener) media.addListener(onSystemThemeChange);
    }
  }

  // -------------------------
  // NAV / MOBILE MENU
  // -------------------------
  function setupNav() {
    var toggle = $('menuToggle');
    var nav = $('mainNav');
    if (!toggle || !nav) return;

    function openNav() {
      nav.classList.add('open');
      toggle.classList.add('open');
      toggle.setAttribute('aria-expanded', 'true');
      toggle.setAttribute('aria-label', 'Close menu');
      document.body.classList.add('nav-open');
    }

    function closeNav() {
      nav.classList.remove('open');
      toggle.classList.remove('open');
      toggle.setAttribute('aria-expanded', 'false');
      toggle.setAttribute('aria-label', 'Open menu');
      document.body.classList.remove('nav-open');
    }

    toggle.addEventListener('click', function () {
      if (nav.classList.contains('open')) closeNav();
      else openNav();
    });

    // Close when clicking a nav link
    nav.querySelectorAll('a[href^="#"]').forEach(function (link) {
      link.addEventListener('click', function () {
        closeNav();
      });
    });

    // Close on Escape
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && nav.classList.contains('open')) {
        closeNav();
        toggle.focus();
      }
    });

    // Reset on resize to desktop
    var resizeTimer = null;
    window.addEventListener('resize', function () {
      window.clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(function () {
        if (window.innerWidth > 860) {
          closeNav();
        }
      }, 100);
    });
  }

  // -------------------------
  // SMOOTH ANCHOR OFFSET (for sticky header)
  // -------------------------
  function setupSmoothAnchors() {
    document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
      anchor.addEventListener('click', function (e) {
        var targetId = anchor.getAttribute('href');
        if (!targetId || targetId === '#') return;
        var target = document.querySelector(targetId);
        if (!target) return;
        e.preventDefault();
        var header = document.querySelector('.site-header');
        var offset = header ? header.offsetHeight + 16 : 80;
        var top = target.getBoundingClientRect().top + window.pageYOffset - offset;
        window.scrollTo({ top: Math.max(top, 0), behavior: 'smooth' });
        // update hash without jump
        history.pushState(null, '', targetId);
      });
    });
  }

  // -------------------------
  // LIVE PRICE FEED
  // -------------------------
  function setPriceStatus(message, isLive) {
    var status = $('buildPriceUpdated');
    var laptopStatus = $('laptopPriceUpdated');
    var badge = $('laptopPriceStatus');
    var text = badge ? badge.querySelector('.price-status-text') : null;
    var dot = badge ? badge.querySelector('.price-status-dot') : null;
    if (status) status.textContent = message;
    if (laptopStatus) laptopStatus.textContent = message;
    if (text) text.textContent = isLive ? 'Live market rate active' : 'Using market estimate (live rate unavailable)';
    if (dot) dot.classList.toggle('live', !!isLive);
    if (badge) badge.classList.toggle('is-live', !!isLive);
  }

  function updatePriceStatusText() {
    if (marketState.live && marketState.lastUpdated) {
      var t = marketState.lastUpdated.toLocaleString('en-IN', { hour: '2-digit', minute: '2-digit', day: '2-digit', month: 'short' });
      setPriceStatus('Live market estimate updated: ' + t + ' (USD/INR ' + marketState.usdInr.toFixed(2) + '). Prices are subject to change.', true);
    } else {
      setPriceStatus('Estimated market prices (live rate unavailable right now). Prices are subject to change.', false);
    }
  }

  async function fetchLiveRate() {
    // Uses a public USD/INR reference rate to make estimates responsive to market movement.
    // If it fails (offline/CORS/rate limit), the site keeps working with base estimates.
    const controller = new AbortController();
    const timer = setTimeout(function () { controller.abort(); }, 4500);
    try {
      const res = await fetch('https://open.er-api.com/v6/latest/USD', {
        signal: controller.signal,
        cache: 'no-store',
        headers: { 'accept': 'application/json' }
      });
      clearTimeout(timer);
      if (!res.ok) throw new Error('rate http ' + res.status);
      const data = await res.json();
      const rate = data && data.rates && data.rates.INR;
      if (typeof rate === 'number' && isFinite(rate) && rate > 50 && rate < 150) {
        marketState.usdInr = rate;
        marketState.lastUpdated = new Date();
        marketState.source = 'open.er-api.com (USD/INR)';
        marketState.live = true;
        updatePriceStatusText();
        renderBuilder();
        renderLaptopQuote();
        return true;
      }
      throw new Error('bad rate');
    } catch (err) {
      clearTimeout(timer);
      marketState.live = false;
      marketState.usdInr = null;
      marketState.lastUpdated = null;
      updatePriceStatusText();
      renderBuilder();
      renderLaptopQuote();
      return false;
    }
  }

  // -------------------------
  // INIT
  // -------------------------
  function bindEvents() {
    // Preset chips
    var purposeChips = $('purposeChips');
    if (purposeChips) {
      purposeChips.addEventListener('click', function (e) {
        var chip = e.target.closest('.chip[data-preset]');
        if (!chip) return;
        var preset = chip.getAttribute('data-preset');
        applyPreset(preset);
      });
    }

    // Option cards (event delegation per container)
    ['cpu', 'gpu', 'ram', 'storage', 'motherboard', 'psu', 'case'].forEach(function (cat) {
      var container = $('options-' + cat);
      if (container) {
        container.addEventListener('click', handleOptionClick);
      }
    });

    // Build WhatsApp button
    var buildBtn = $('sendBuildWhatsapp');
    if (buildBtn) {
      buildBtn.addEventListener('click', function () {
        var msg = buildWhatsAppMessage();
        window.open(waLink(msg), '_blank', 'noopener');
      });
    }

    // Laptop configurator
    ['laptopBrand', 'laptopCpu', 'laptopRam', 'laptopStorage', 'laptopUse'].forEach(function (id) {
      var el = $(id);
      if (el) {
        el.addEventListener('change', function () {
          readLaptopForm();
          renderLaptopQuote();
        });
      }
    });

    var laptopBtn = $('sendLaptopWhatsapp');
    if (laptopBtn) {
      laptopBtn.addEventListener('click', function () {
        readLaptopForm();
        var msg = buildLaptopWhatsAppMessage();
        window.open(waLink(msg), '_blank', 'noopener');
      });
    }

    // Enquiry form
    var form = $('enquiryForm');
    if (form) {
      form.addEventListener('submit', handleEnquirySubmit);
    }
  }

  function setFooterYear() {
    var el = $('footerYear');
    if (el) el.textContent = String(new Date().getFullYear());
  }

  function init() {
    setFooterYear();
    setupTheme();
    setupNav();
    setupSmoothAnchors();
    bindEvents();

    // Default preset
    applyPreset('everyday');

    // Laptop configurator
    readLaptopForm();
    renderLaptopQuote();
    updatePriceStatusText();

    // Live market rate (updates estimates when available)
    fetchLiveRate();
    // Refresh periodically while page is open (keeps it "dynamic")
    setInterval(fetchLiveRate, 5 * 60 * 1000);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

})();
