const START = 100000;

const assets = [
  {
    id: 'btc',
    name: 'Bitcoin',
    symbol: 'BTC',
    icon: '₿',
    class: 'btc',
    price: 42500,
    change: 2.4
  },
  {
    id: 'eth',
    name: 'Ethereum',
    symbol: 'ETH',
    icon: '◆',
    class: 'eth',
    price: 2250,
    change: 1.3
  },
  {
    id: 'nft',
    name: 'Cosmic Ape #042',
    symbol: 'NFT',
    icon: '🪐',
    class: 'nft',
    artClass: 'nft-cosmic',
    collection: 'Cosmic Apes',
    rarity: 'Legendární',
    price: 7800,
    change: 5.8
  },
  {
    id: 'pixel',
    name: 'Pixel Crown #118',
    symbol: 'NFT',
    icon: '👑',
    class: 'nft',
    artClass: 'nft-pixel',
    collection: 'Pixel Royals',
    rarity: 'Epický',
    price: 3400,
    change: -1.2
  },
  {
    id: 'neonFox',
    name: 'Neon Fox #017',
    symbol: 'NFT',
    icon: '🦊',
    class: 'nft',
    artClass: 'nft-fox',
    collection: 'Neon Wildlife',
    rarity: 'Vzácný',
    price: 5200,
    change: 4.2
  },
  {
    id: 'astralDragon',
    name: 'Astral Dragon #009',
    symbol: 'NFT',
    icon: '🐉',
    class: 'nft',
    artClass: 'nft-dragon',
    collection: 'Astral Beasts',
    rarity: 'Legendární',
    price: 14600,
    change: 7.1
  },
  {
    id: 'cyberLotus',
    name: 'Cyber Lotus #031',
    symbol: 'NFT',
    icon: '🪷',
    class: 'nft',
    artClass: 'nft-lotus',
    collection: 'Cyber Botanica',
    rarity: 'Epický',
    price: 6700,
    change: -1.6
  },
  {
    id: 'voidSamurai',
    name: 'Void Samurai #077',
    symbol: 'NFT',
    icon: '🥷',
    class: 'nft',
    artClass: 'nft-samurai',
    collection: 'Void Legends',
    rarity: 'Legendární',
    price: 11900,
    change: 3.8
  }
];
const properties = [
  {
    id: 'studio',
    name: 'Městský ateliér',
    icon: '🏢',
    price: 45000,
    rent: 35,
    desc: 'Malý startovací byt'
  },
  {
    id: 'cabin',
    name: 'Horská chata',
    icon: '🏡',
    price: 90000,
    rent: 85,
    desc: 'Útulná chata v horách'
  },
  {
    id: 'tower',
    name: 'Luxusní věž',
    icon: '🏙️',
    price: 250000,
    rent: 260,
    desc: 'Prémiová adresa ve městě'
  },
  {
    id: 'forestCabin',
    name: 'Lesní chata',
    icon: '🌲',
    price: 65000,
    rent: 55,
    desc: 'Klidné útočiště u lesa'
  },
  {
    id: 'familyHome',
    name: 'Rodinný dům',
    icon: '🏠',
    price: 160000,
    rent: 150,
    desc: 'Prostorný dům na předměstí'
  },
  {
    id: 'office',
    name: 'Kancelářská budova',
    icon: '🏬',
    price: 400000,
    rent: 420,
    desc: 'Moderní prostory pro firmy'
  },
  {
    id: 'hotel',
    name: 'Městský hotel',
    icon: '🏨',
    price: 850000,
    rent: 950,
    desc: 'Výnosný hotel v centru'
  }
];
const earningJobs = [
  {
    name: 'Denní zakázka',
    description: 'Dokonči simulovanou analýzu trhu.',
    reward: 1200,
    action: 'Vybrat odměnu'
  },
  {
    name: 'Mini práce',
    description: 'Vezmi rychlou herní brigádu.',
    reward: 250,
    action: 'Pracovat'
  },
  {
    name: 'Krátký dotazník',
    description: 'Odpověz na krátký simulovaný průzkum.',
    reward: 400,
    action: 'Vyplnit'
  },
  {
    name: 'Kontrola portfolia',
    description: 'Zkontroluj fiktivní investiční přehled.',
    reward: 650,
    action: 'Zkontrolovat'
  },
  {
    name: 'Tržní výzva',
    description: 'Splň speciální výzvu simulovaného trhu.',
    reward: 900,
    action: 'Splnit výzvu'
  },
  {
    name: 'Grafický návrh',
    description: 'Připrav vizuální návrh pro herní startup.',
    reward: 700,
    action: 'Odevzdat návrh'
  },
  {
    name: 'Městský rozvoz',
    description: 'Doruč virtuální zásilku přes neonové město.',
    reward: 500,
    action: 'Doručit'
  },
  {
    name: 'Audit portfolia',
    description: 'Zkontroluj investiční plán herního klienta.',
    reward: 1500,
    action: 'Dokončit audit'
  }
];
const earningUpgrades = [
  {
    id: 'tools',
    name: 'Lepší nástroje',
    price: 15000,
    bonus: 0.25,
    description: 'Odměny za úkoly budou o 25 % vyšší.'
  },
  {
    id: 'automation',
    name: 'Automatizace práce',
    price: 40000,
    bonus: 0.5,
    description: 'Odměny za úkoly budou o 50 % vyšší.'
  },
  {
    id: 'proNetwork',
    name: 'Profesionální síť',
    price: 100000,
    bonus: 1,
    description: 'Odměny za úkoly budou o 100 % vyšší.'
  }
];
const defaultState = () => ({
  cash: START,
  holdings: {},
  owned: [],
  upgrades: {},
  dailyClaimedOn: '',
  history: [{text:'Startovní bonus',amount:START,kind:'in',time:Date.now()}],
  earned: 0
});

function load() {
  try {
    const savedState = JSON.parse(localStorage.getItem('neonCapitalSave'));
    if (savedState && typeof savedState.cash === 'number') {
      savedState.upgrades =
        savedState.upgrades && typeof savedState.upgrades === 'object'
          ? savedState.upgrades
          : {};
      savedState.dailyClaimedOn =
        typeof savedState.dailyClaimedOn === 'string'
          ? savedState.dailyClaimedOn
          : '';
      savedState.earned =
        Number.isFinite(savedState.earned) ? savedState.earned : 0;
      return savedState;
    }
  } catch (error) {}

  return defaultState();
}

let state = load();

function save() {
  localStorage.setItem('neonCapitalSave', JSON.stringify(state));
}

function money(value) {
  return Math.floor(value).toLocaleString('cs-CZ') + ' $';
}

function totalAssets() {
  const holdingsValue = Object.entries(state.holdings).reduce(
    (sum, [id, quantity]) => sum + quantity * assetPrice(id),
    0
  );
  const propertiesValue = state.owned.reduce(
    (sum, id) => sum + properties.find(property => property.id === id).price,
    0
  );

  return holdingsValue + propertiesValue;
}

function assetPrice(id) {
  return assets.find(asset => asset.id === id).price;
}

function total() {
  return state.cash + totalAssets();
}

function earningMultiplier() {
  return 1 + earningUpgrades.reduce(
    (sum, upgrade) => sum + (state.upgrades[upgrade.id] ? upgrade.bonus : 0),
    0
  );
}

function localDateKey(date = new Date()) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

function dailyRent() {
  return state.owned.reduce(
    (sum, id) => sum + properties.find(property => property.id === id).rent,
    0
  );
}

function toast(message) {
  const element = document.getElementById('toast');
  element.textContent = message;
  element.classList.add('show');
  clearTimeout(window.toastTimer);
  window.toastTimer = setTimeout(() => element.classList.remove('show'), 2100);
}

function record(text, amount, kind) {
  state.history.unshift({text, amount, kind, time:Date.now()});
  state.history = state.history.slice(0, 40);
  save();
}

function assetHTML(asset) {
  const isNft = asset.class === 'nft';
  const changeColor = asset.change >= 0 ? 'var(--green)' : 'var(--red)';
  const changeIcon = asset.change >= 0 ? '↗ +' : '↘ ';
  let cardClass = 'asset';
  const coinClass = isNft
    ? 'coin nft nft-art'
    : `coin ${asset.class}`;
  const subtitle = isNft
    ? `<div class="nft-meta"><small>${asset.collection}</small><span class="nft-rarity">${asset.rarity}</span></div>`
    : `<small>${asset.symbol} · simulovaná cena</small>`;

  if (isNft) {
    cardClass += ` nft-card ${asset.artClass}`;
  } else if (asset.class === 'btc' || asset.class === 'eth') {
    cardClass += ` crypto-card ${asset.class}-card`;
  }

  return `
    <div class="${cardClass}" onclick="openAsset('${asset.id}')">
      <div class="${coinClass}">${asset.icon}</div>
      <div class="asset-info">
        <b>${asset.name}</b>
        ${subtitle}
      </div>
      <div class="price">${money(asset.price)}<small style="color:${changeColor}">${changeIcon}${asset.change.toFixed(1)} %</small></div>
    </div>
  `.trim();
}

function renderHistory(target, limit) {
  const element = document.getElementById(target);
  const items = state.history.slice(0, limit || 40);

  element.innerHTML = items.length
    ? items.map(item => `
      <div class="history-item">
        <span>${item.text}<br><small style="color:var(--muted)">${new Date(item.time).toLocaleString('cs-CZ')}</small></span>
        <b style="color:${item.kind === 'in' ? 'var(--green)' : 'var(--red)'}">${item.kind === 'in' ? '+' : '−'}${money(item.amount)}</b>
      </div>
    `.trim()).join('')
    : '<p class="muted">Zatím tu nic není.</p>';
}

function render() {
  document.getElementById('cashBalance').innerHTML =
    money(state.cash).replace(' $', ' <small>$</small>');
  document.getElementById('cashValue').textContent = money(state.cash);
  document.getElementById('assetValue').textContent = money(totalAssets());
  document.getElementById('homeMarket').innerHTML =
    assets.slice(0, 4).map(assetHTML).join('');
  document.getElementById('marketList').innerHTML = assets.map(assetHTML).join('');

  const holdings = Object.entries(state.holdings).filter(([, quantity]) => quantity > 0);
  document.getElementById('holdings').innerHTML = holdings.length
    ? holdings.map(([id, quantity]) => {
      const asset = assets.find(item => item.id === id);
      return `
        <div class="listing">
          <div>
            <b>${asset.icon} ${asset.name}</b>
            <small>${quantity.toFixed(4)} ${asset.symbol} · ${money(quantity * asset.price)}</small>
          </div>
          <button class="buy sell" onclick="sellAsset('${id}')">Prodat</button>
        </div>
      `.trim();
    }).join('')
    : '<p class="muted">Zatím nic nevlastníš. Zkus koupit první aktivum na trhu.</p>';

  document.getElementById('propertyList').innerHTML = properties.map(property => {
    const owned = state.owned.includes(property.id);
    const action = owned
      ? `<button class="buy sell" onclick="sellProperty('${property.id}')">Prodat · ${money(property.price)}</button>`
      : `<button class="buy" onclick="buyProperty('${property.id}')">Koupit</button>`;

    return `
      <div class="listing">
        <div>
          <b>${property.icon} ${property.name}</b>
          <small>${property.desc} · bonus ${money(property.rent)}/min</small>
          <small style="color:var(--text)">${money(property.price)}</small>
        </div>
        ${action}
      </div>
    `.trim();
  }).join('');

  renderHistory('homeHistory', 3);
  renderHistory('allHistory', 40);
}

function showPage(id) {
  document.querySelectorAll('.page').forEach(page => {
    page.classList.toggle('active', page.id === id);
  });

  const navButtons = document.querySelectorAll('.nav button');
  navButtons.forEach(button => {
    button.classList.toggle('active', button.dataset.page === id);
  });

  const navIndex = Array.from(navButtons).findIndex(button => button.dataset.page === id);
  document.querySelector('.nav-inner').style.setProperty(
    '--nav-x',
    `${Math.max(navIndex, 0) * 100}%`
  );
  render();
  window.scrollTo({top: 0, behavior: 'smooth'});
}

function openModal(type, id) {
  const background = document.getElementById('modalBg');
  const content = document.getElementById('modalContent');
  background.classList.add('show');

  if (type === 'earn') {
    document.getElementById('modalTitle').textContent = 'Vydělat kredity';
    const multiplier = earningMultiplier();
    const bonusPercent = Math.round((multiplier - 1) * 100);
    const dailyReward = Math.round(2500 * multiplier);
    const dailyClaimed = state.dailyClaimedOn === localDateKey();
    const rent = dailyRent();
    content.innerHTML =
      `<p class="muted">Vyber si herní úkol a získej fiktivní odměnu. Bonus z upgradů: +${bonusPercent} %.</p>` +
      `
        <div class="panel daily-reward">
          <h3>🎁 Denní bonus</h3>
          <p class="muted">${dailyClaimed
            ? 'Dnešní bonus už máš vybraný. Vrať se zítra pro další.'
            : 'Přihlas se každý den a vyzvedni si odměnu.'}</p>
          <button class="primary" onclick="claimDailyReward()" ${dailyClaimed ? 'disabled' : ''}>
            ${dailyClaimed ? 'Dnešní bonus vybrán ✓' : `Vybrat bonus · ${money(dailyReward)}`}
          </button>
        </div>
        <div class="panel rent-income">
          <h3>🏠 Pasivní příjem z nájmů</h3>
          <p class="muted">${rent
            ? `Tvoje nemovitosti vydělávají ${money(rent)} každou minutu.`
            : 'Kup nemovitost a získávej herní kredity každou minutu.'}</p>
          <button class="secondary" onclick="closeModal();showPage('property')">Spravovat nemovitosti</button>
        </div>
      ` +
      earningJobs.map(job => {
        const reward = Math.round(job.reward * multiplier);
        return `
          <div class="panel">
            <h3>${job.name}</h3>
            <p class="muted">${job.description}</p>
            <button class="primary" onclick="earn(${reward},'${job.name}')">
              ${job.action} +${money(reward)}
            </button>
          </div>
        `.trim();
      }).join('');
  }

  if (type === 'upgrades') {
    document.getElementById('modalTitle').textContent = 'Upgrady výdělku';
    const bonusPercent = Math.round((earningMultiplier() - 1) * 100);
    content.innerHTML =
      `<p class="muted">Upgrady trvale zvýší odměny za všechny úkoly. Aktuální bonus: +${bonusPercent} %.</p>` +
      earningUpgrades.map(upgrade => {
        const status = state.upgrades[upgrade.id]
          ? '<span style="color:var(--green);font-size:12px">Zakoupeno ✓</span>'
          : `<button class="primary" onclick="buyUpgrade('${upgrade.id}')">Koupit · ${money(upgrade.price)}</button>`;
        return `
          <div class="panel">
            <h3>${upgrade.name}</h3>
            <p class="muted">${upgrade.description}</p>
            ${status}
          </div>
        `.trim();
      }).join('');
  }

  if (type === 'buy') {
    document.getElementById('modalTitle').textContent = 'Rychlý nákup';
    content.innerHTML =
      '<p class="muted">Vyber aktivum na tržišti a zadej částku.</p>' +
      '<button class="primary" onclick="closeModal();showPage(\'market\')">Otevřít tržiště</button>';
  }

  if (type === 'asset') {
    const asset = assets.find(item => item.id === id);
    const nftShowcase = asset.class === 'nft'
      ? `
        <div class="nft-showcase ${asset.artClass}">
          <span class="nft-showcase-tag">DIGITÁLNÍ SBĚRATELSKÝ KOUSEK</span>
          <span class="nft-showcase-icon">${asset.icon}</span>
          <div class="nft-showcase-meta">
            <span>${asset.collection}</span>
            <span class="nft-rarity">${asset.rarity}</span>
          </div>
        </div>
      `
      : '';
    document.getElementById('modalTitle').textContent = asset.name;
    content.innerHTML =
      nftShowcase +
      `<div class="stat"><small>Aktuální simulovaná cena</small><b>${money(asset.price)}</b></div>` +
      '<label>Kolik $ chceš investovat?</label>' +
      `<input id="buyAmount" type="number" min="1" max="${state.cash}" placeholder="Např. 5000">` +
      `<button class="primary" onclick="buyAsset('${id}')">Koupit ${asset.symbol}</button>` +
      '<p class="muted" style="margin-top:12px">Nákupy jsou pouze herní simulace. Ceny se mohou měnit.</p>';
  }
}

function closeModal() {
  document.getElementById('modalBg').classList.remove('show');
}

function earn(amount, activity = 'Herní odměna') {
  state.cash += amount;
  state.earned += amount;
  record(activity, amount, 'in');
  closeModal();
  render();
  toast('+' + money(amount) + ' připsáno!');
}

function claimDailyReward() {
  const today = localDateKey();
  if (state.dailyClaimedOn === today) {
    toast('Dnešní bonus už máš vybraný.');
    return;
  }

  const reward = Math.round(2500 * earningMultiplier());
  state.dailyClaimedOn = today;
  state.cash += reward;
  state.earned += reward;
  record('Denní bonus', reward, 'in');
  closeModal();
  render();
  toast('Denní bonus +' + money(reward) + ' připsán!');
}

function buyUpgrade(id) {
  const upgrade = earningUpgrades.find(item => item.id === id);
  if (!upgrade) {
    toast('Upgrade nebyl nalezen.');
    return;
  }
  if (state.upgrades[id]) {
    toast('Tento upgrade už máš.');
    return;
  }
  if (state.cash < upgrade.price) {
    toast('Nemáš dostatek prostředků.');
    return;
  }

  state.cash -= upgrade.price;
  state.upgrades[id] = true;
  record('Upgrade: ' + upgrade.name, upgrade.price, 'out');
  render();
  openModal('upgrades');
  toast('Upgrade zakoupen! Odměny za úkoly se zvýšily.');
}

function openAsset(id) {
  openModal('asset', id);
}

function buyAsset(id) {
  const amount = Number(document.getElementById('buyAmount').value);
  const asset = assets.find(item => item.id === id);
  if (!Number.isFinite(amount) || amount <= 0 || amount > state.cash) {
    toast('Zadej platnou částku.');
    return;
  }

  const quantity = amount / asset.price;
  state.cash -= amount;
  state.holdings[id] = (state.holdings[id] || 0) + quantity;
  record('Nákup ' + asset.name, amount, 'out');
  closeModal();
  render();
  toast('Nákup dokončen ✨');
}

function sellAsset(id) {
  const quantity = state.holdings[id] || 0;
  if (quantity <= 0) return;

  const value = quantity * assetPrice(id);
  state.cash += value;
  state.holdings[id] = 0;
  record('Prodej ' + assets.find(asset => asset.id === id).name, value, 'in');
  render();
  toast('Aktivum prodáno');
}

function buyProperty(id) {
  const property = properties.find(item => item.id === id);
  if (state.owned.includes(id)) return;
  if (state.cash < property.price) {
    toast('Nemáš dostatek prostředků.');
    return;
  }

  state.cash -= property.price;
  state.owned.push(id);
  record('Nákup: ' + property.name, property.price, 'out');
  render();
  toast('Nemovitost je tvoje! 🏡');
}

function sellProperty(id) {
  const property = properties.find(item => item.id === id);
  if (!property || !state.owned.includes(id)) {
    toast('Tuto nemovitost nevlastníš.');
    return;
  }

  state.owned = state.owned.filter(ownedId => ownedId !== id);
  state.cash += property.price;
  record('Prodej: ' + property.name, property.price, 'in');
  render();
  toast('Nemovitost prodána za ' + money(property.price));
}

function resetGame() {
  if (!confirm('Opravdu chceš smazat postup a začít znovu?')) return;

  localStorage.removeItem('neonCapitalSave');
  state = load();
  render();
  toast('Nová hra zahájena');
}

setInterval(() => {
  const rent = state.owned.reduce(
    (sum, id) => sum + properties.find(property => property.id === id).rent,
    0
  );
  if (rent) {
    state.cash += rent;
    record('Výnos z nemovitostí', rent, 'in');
    render();
  }
}, 60000);

setInterval(() => {
  assets.forEach(asset => {
    const drift = (Math.random() - 0.47) * 0.018;
    asset.price = Math.max(100, asset.price * (1 + drift));
    asset.change = Math.max(-9, Math.min(9, asset.change + (Math.random() - 0.5) * 0.5));
  });
  render();
}, 9000);

render();
if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('./service-worker.js').catch(error => {
      console.error('Service worker registration failed:', error);
    });
  });
}
