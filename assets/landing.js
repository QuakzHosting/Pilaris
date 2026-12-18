(function () {
  'use strict';

  document.getElementById('year').textContent = new Date().getFullYear();

  /* Mobile menu */
  var menuBtn = document.getElementById('menuBtn');
  var mobileMenu = document.getElementById('mobileMenu');
  if (menuBtn && mobileMenu) {
    menuBtn.addEventListener('click', function () {
      var open = mobileMenu.classList.toggle('open');
      menuBtn.setAttribute('aria-expanded', String(open));
      menuBtn.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    });
    mobileMenu.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        mobileMenu.classList.remove('open');
        menuBtn.setAttribute('aria-expanded', 'false');
        menuBtn.setAttribute('aria-label', 'Open menu');
      });
    });
  }

  /* Supported games switcher */
  var gamesData = {
    minecraft: {
      title: 'Minecraft',
      tag: 'JAVA & BEDROCK',
      desc: 'Run vanilla SMPs, high-player Paper networks, or heavy Forge and Fabric modpacks without TPS drops. Choose your server edition, install plugins and mods from the panel, and manage worlds directly from the panel.',
      loaders: 'Paper, Spigot, Vanilla, Forge, Fabric, NeoForge, Bedrock',
      ram: '4 GB starter, upgradeable',
      mods: 'Modrinth, Spigot',
      cta: 'Deploy Minecraft Server',
      href: 'https://console.pilaris.pro/servers/new'
    },
    rust: {
      title: 'Rust (Coming Soon)',
      tag: 'COMING SOON',
      desc: 'Rust server hosting is currently on our roadmap. Follow status.pilaris.pro or our Discord for launch updates.',
      loaders: 'Oxide / uMod (Planned)',
      ram: '8 GB – 16 GB',
      mods: 'uMod, Custom Maps',
      cta: 'Get launch updates on Discord',
      href: 'https://discord.gg/Vsujk4cq5G'
    },
    palworld: {
      title: 'Palworld (Coming Soon)',
      tag: 'COMING SOON',
      desc: 'Palworld dedicated server hosting is currently on our roadmap. Follow status.pilaris.pro for launch updates.',
      loaders: 'Dedicated SteamCMD (Planned)',
      ram: '8 GB – 16 GB',
      mods: 'Server Configs',
      cta: 'Get launch updates on Discord',
      href: 'https://discord.gg/Vsujk4cq5G'
    },
    valheim: {
      title: 'Valheim (Coming Soon)',
      tag: 'COMING SOON',
      desc: 'Valheim dedicated server hosting is currently on our roadmap. Follow status.pilaris.pro for launch updates.',
      loaders: 'BepInEx (Planned)',
      ram: '4 GB – 8 GB',
      mods: 'Thunderstore',
      cta: 'Get launch updates on Discord',
      href: 'https://discord.gg/Vsujk4cq5G'
    },
    cs2: {
      title: 'Counter-Strike 2 (Coming Soon)',
      tag: 'COMING SOON',
      desc: 'Counter-Strike 2 server hosting is currently on our roadmap. Follow status.pilaris.pro for launch updates.',
      loaders: 'CS2 Dedicated (Planned)',
      ram: '4 GB – 8 GB',
      mods: 'Steam Workshop',
      cta: 'Get launch updates on Discord',
      href: 'https://discord.gg/Vsujk4cq5G'
    },
    ark: {
      title: 'ARK: Survival Ascended (Coming Soon)',
      tag: 'COMING SOON',
      desc: 'ARK: Survival Ascended hosting is currently on our roadmap. Follow status.pilaris.pro for launch updates.',
      loaders: 'ASA Dedicated (Planned)',
      ram: '12 GB – 24 GB',
      mods: 'CurseForge Mods',
      cta: 'Get launch updates on Discord',
      href: 'https://discord.gg/Vsujk4cq5G'
    }
  };

  var gameCards = Array.prototype.slice.call(document.querySelectorAll('.game-card'));
  function selectGame(card) {
    var data = gamesData[card.dataset.game];
    if (!data) return;
    gameCards.forEach(function (c) {
      c.classList.remove('active');
      c.setAttribute('aria-selected', 'false');
    });
    card.classList.add('active');
    card.setAttribute('aria-selected', 'true');

    document.getElementById('gameTitle').textContent = data.title;
    document.getElementById('gameTag').textContent = data.tag;
    document.getElementById('gameDesc').textContent = data.desc;
    document.getElementById('gameLoaders').textContent = data.loaders;
    document.getElementById('gameRam').textContent = data.ram;
    document.getElementById('gameMods').textContent = data.mods;
    var cta = document.getElementById('gameCta');
    cta.firstChild.textContent = data.cta + ' ';
    cta.href = data.href || 'https://console.pilaris.pro/servers/new';
  }
  gameCards.forEach(function (card, idx) {
    card.addEventListener('click', function () { selectGame(card); });
    card.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
        e.preventDefault();
        var next = gameCards[(idx + 1) % gameCards.length];
        next.focus(); selectGame(next);
      } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
        e.preventDefault();
        var prev = gameCards[(idx - 1 + gameCards.length) % gameCards.length];
        prev.focus(); selectGame(prev);
      }
    });
  });

  /* Control panel tour */
  var panelShots = {
    dashboard: { title: 'Dashboard Overview', desc: 'Monitor active game servers, resource usage, and recent activity at a glance.', path: '/dashboard', src: 'assets/pilaris-dashboard-all/shots/dashboard.png' },
    servers: { title: 'Server Fleet', desc: 'View all your running game instances, IP addresses, and live player status in one list.', path: '/servers', src: 'assets/pilaris-dashboard-all/shots/servers.png' },
    create: { title: 'Create Server', desc: 'Pick your game, resources, and the Stockholm location to deploy a new server. A Paper server is usually ready in about a minute; modpacks can take several minutes.', path: '/servers/create', src: 'assets/pilaris-dashboard-all/shots/create.png' },
    manage: { title: 'Manage & Live Console', desc: 'Send console commands, watch real-time logs, and track CPU/RAM telemetry.', path: '/servers/manage', src: 'assets/pilaris-dashboard-all/shots/manage.png' },
    files: { title: 'Web File Manager', desc: 'Browse directories, upload world saves, and edit configuration files in the browser.', path: '/servers/files', src: 'assets/pilaris-dashboard-all/shots/files.png' },
    plugins: { title: 'Plugins & Modpacks', desc: 'Search and install plugins or mods with one click directly onto your server.', path: '/servers/plugins', src: 'assets/pilaris-dashboard-all/shots/plugins.png' },
    worlds: { title: 'World Management', desc: 'Manage active worlds, upload custom maps, and reset dimensions safely.', path: '/servers/worlds', src: 'assets/pilaris-dashboard-all/shots/worlds.png' },
    backups: { title: 'Backups', desc: 'Create a backup snapshot before risky changes and restore it with 1-click rollback. Self-service and not guaranteed - keep your own copies.', path: '/servers/backups', src: 'assets/pilaris-dashboard-all/shots/backups.png' },
    store: { title: 'Store & Credits', desc: 'Manage your Pilaris Credits, upgrade server resources, and view billing history.', path: '/store', src: 'assets/pilaris-dashboard-all/shots/store.png' }
  };
  var panelTabs = Array.prototype.slice.call(document.querySelectorAll('.panel-tab'));
  function selectPanelTab(tab) {
    var shot = panelShots[tab.dataset.shot];
    if (!shot) return;
    panelTabs.forEach(function (t) { t.setAttribute('aria-selected', 'false'); });
    tab.setAttribute('aria-selected', 'true');
    document.getElementById('panelTitle').textContent = shot.title;
    document.getElementById('panelDesc').textContent = shot.desc;
    document.getElementById('panelPath').textContent = shot.path;
    var img = document.getElementById('panelImg');
    img.src = shot.src;
    img.alt = 'Pilaris ' + shot.title;
  }
  panelTabs.forEach(function (tab, idx) {
    tab.addEventListener('click', function () { selectPanelTab(tab); });
    tab.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowRight') {
        e.preventDefault();
        var next = panelTabs[(idx + 1) % panelTabs.length];
        next.focus(); selectPanelTab(next);
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        var prev = panelTabs[(idx - 1 + panelTabs.length) % panelTabs.length];
        prev.focus(); selectPanelTab(prev);
      }
    });
  });

  /* PLR upgrades vs weekly rentals */
  var plcPermBtn = document.getElementById('plcPermBtn');
  var plcRentBtn = document.getElementById('plcRentBtn');
  var plcModeTitle = document.getElementById('plcModeTitle');
  var plcModeDesc = document.getElementById('plcModeDesc');
  if (plcPermBtn && plcRentBtn) {
    plcPermBtn.addEventListener('click', function () {
      plcPermBtn.setAttribute('aria-selected', 'true');
      plcRentBtn.setAttribute('aria-selected', 'false');
      plcModeTitle.textContent = 'Permanent Resource Upgrades';
      plcModeDesc.textContent = "Spend PLR once to permanently add RAM, disk space, or CPU to your account's resource pool. The extra resources are account-wide, not tied to one server: they stay with your account and are not lost when you delete a server, so any server you create can use them.";
    });
    plcRentBtn.addEventListener('click', function () {
      plcRentBtn.setAttribute('aria-selected', 'true');
      plcPermBtn.setAttribute('aria-selected', 'false');
      plcModeTitle.textContent = 'Weekly Resource Rentals';
      plcModeDesc.textContent = 'Rent extra RAM, Disk, or CPU for 7 days at a time using PLR—ideal for weekend modpack events or temporary player spikes.';
    });
  }

  /* Server sizing estimator */
  var sizingMatrix = {
    vanilla: {
      small: { ram: '4 GB (Free)', cpu: '150% (Free)', disk: '10 GB (Free)', note: 'Fits comfortably on the Free Starter tier (4 GB RAM · 10 GB Disk · 150% CPU).' },
      medium: { ram: '3–4 GB', cpu: '150%', disk: '5 GB', note: 'Start free, then use PLR weekly rentals or permanent upgrades for extra chunk headroom.' },
      large: { ram: '6 GB+', cpu: '200%', disk: '8 GB+', note: 'Recommended to upgrade RAM and CPU permanently with PLR for smooth 15+ player worlds.' }
    },
    plugins: {
      small: { ram: '4 GB (Free)', cpu: '150% (Free)', disk: '10 GB (Free)', note: 'Free Starter handles Paper with light plugins for friends.' },
      medium: { ram: '4 GB', cpu: '150%', disk: '5 GB', note: 'Add a quick PLR RAM & Disk boost for 15+ plugins and larger world borders.' },
      large: { ram: '6–8 GB', cpu: '200%', disk: '10 GB', note: 'Upgrade permanently with PLR to keep TPS steady with heavy plugin suites.' }
    },
    modded: {
      small: { ram: '4 GB', cpu: '150%', disk: '6 GB', note: 'Start on Free Starter, then rent or upgrade RAM with PLR for Forge/Fabric packs.' },
      medium: { ram: '6 GB', cpu: '200%', disk: '8 GB', note: 'Use PLR permanent upgrades or weekly rentals for smooth modded co-op.' },
      large: { ram: '8 GB+', cpu: '250%', disk: '12 GB+', note: 'Heavy modpacks with 15+ players benefit from permanent PLR RAM & CPU upgrades.' }
    }
  };
  var estGame = document.getElementById('estGame');
  var estPlayers = document.getElementById('estPlayers');
  function updateEstimator() {
    if (!estGame || !estPlayers) return;
    var rec = sizingMatrix[estGame.value][estPlayers.value];
    document.getElementById('estRam').textContent = rec.ram;
    document.getElementById('estCpu').textContent = rec.cpu;
    document.getElementById('estDisk').textContent = rec.disk;
    document.getElementById('estNote').textContent = rec.note;
  }
  if (estGame && estPlayers) {
    estGame.addEventListener('change', updateEstimator);
    estPlayers.addEventListener('change', updateEstimator);
    updateEstimator();
  }

  /* Reveal on scroll */
  var revealEls = Array.prototype.slice.call(document.querySelectorAll('.reveal'));
  if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08, rootMargin: '0px 0px -30px 0px' });
    revealEls.forEach(function (el) { io.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add('visible'); });
  }
})();
