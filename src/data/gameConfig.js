// src/data/gameConfig.js

// Courbe d'XP plus raide pour ralentir la montée en niveau
export const XP_TABLE = [0, 2000, 5000, 12000, 30000, 75000, 150000, 300000, 1000000];

export const HACK_DICT = {
  'Script Kiddie': [
    "nmap -sS -p 1-65535 --script vuln",
    "hydra -l root -P rockyou.txt ssh",
    "sqlmap -u target.com --dbs",
    "airmon-ng start wlan0",
    "nc -lvp 4444 -e /bin/bash",
    "cat /etc/shadow | grep root",
    "dd if=/dev/zero of=/dev/sda bs=1M"
  ],
  'Competent': [
    "msfvenom -p windows/meterpreter/reverse_tcp",
    "0x41414141_BUFFER_OVERFLOW_EIP",
    "chmod 4000 /usr/bin/vim",
    "SELECT * FROM users WHERE admin='1'--",
    "powershell -NoP -NonI -W Hidden -Exec Bypass",
    "git config --global user.email 'root@dark.net'",
    "docker run -v /:/host -it alpine chroot /host"
  ],
  'Dangerous': [
    "AES_256_CBC_HMAC_SHA256.decrypt(key_iv)",
    "heap_spray(0x0c0c0c0c, shellcode_size)",
    "iptables -A INPUT -p tcp --dport 80 -j DROP",
    "LD_PRELOAD=/lib/libevil.so ./target",
    "base64_decode('U3lzdGVtIEZhaWx1cmU=')",
    "python3 -c 'import pty; pty.spawn(\"/bin/sh\")'",
    "RCE_EXPLOIT --target-offset 0x00401000"
  ],
  'Elite': [
    "SYSTEM_HALT_IMMEDIATE(0xC000021A)",
    "k_mem_write(0xFFFFFFFFFFFFFFFF, 0x00)",
    "VR_OVERRIDE_PROTOCOL::EXECUTE(FORCE)",
    "ZERO_DAY_PAYLOAD_DEPLOY --silent --root",
    "0x90909090_NOP_SLIDE_INJECTION",
    "BYPASS_ASLR_DEP_NX_BIT_FLIP",
    "SHADOW_BROKERS_ETERNALBLUE_V2"
  ],
  'Legendary': [
    "SUDO_KILL_SWITCH --GLOBAL --NO-TRACE",
    "NSA_PRISM_BACKDOOR_INIT(LEVEL_5)",
    "SAT_ORBIT_OVERRIDE::DROP_TABLES('EARTH')",
    "QUANTUM_DECRYPT_ZK_PROOF(P=NP)",
    "CORE_DUMP_0xFFFFFF_KERNEL_PANIC",
    "AI_NEURAL_SHUTDOWN --OVERRIDE-SAFETY"
  ]
};

export const HARDWARE_CATALOG = {
  cpu: [
    { level: 1, name: 'Pentium Legacy', cost: 0, reqLvl: 1, heat: 1, desc: 'Suitable for text editing.' },
    { level: 2, name: 'Core i3 Mobile', cost: 4500, reqLvl: 3, heat: 2, desc: 'Unlocks Competent targets.' },
    { level: 3, name: 'Ryzen Threadripper', cost: 15000, reqLvl: 8, heat: 3, desc: 'Unlocks Dangerous targets.' },
    { level: 4, name: 'Xeon Server Rack', cost: 65000, reqLvl: 15, heat: 4, desc: 'Unlocks Elite targets.' },
    { level: 5, name: 'Quantum Chipset', cost: 250000, reqLvl: 25, heat: 5, desc: 'Unlocks Legendary targets.' },
    { level: 6, name: 'Neural Bio-Processor', cost: 1000000, reqLvl: 40, heat: 6, desc: 'God Mode computing.' },
  ],
  ram: [
    { level: 1, name: '2GB DDR2', cost: 0, reqLvl: 1, bonus: 0, desc: 'Bare minimum.' },
    { level: 2, name: '8GB DDR4', cost: 3000, reqLvl: 3, bonus: 2, desc: '+2s Hack Time.' },
    { level: 3, name: '32GB Gaming Kit', cost: 12000, reqLvl: 7, bonus: 5, desc: '+5s Hack Time.' },
    { level: 4, name: '128GB ECC Server', cost: 45000, reqLvl: 15, bonus: 10, desc: '+10s Hack Time.' },
    { level: 5, name: '1TB Neural Buffer', cost: 200000, reqLvl: 30, bonus: 20, desc: '+20s Hack Time.' },
  ],
  cooling: [
    { level: 1, name: 'Stock Fan', cost: 0, reqLvl: 1, cap: 1, desc: 'Loud and inefficient.' },
    { level: 2, name: 'Copper Heatpipes', cost: 3500, reqLvl: 4, cap: 2, desc: 'Cooling Capacity: 2' },
    { level: 3, name: 'Liquid AIO 360mm', cost: 14000, reqLvl: 9, cap: 3, desc: 'Cooling Capacity: 3' },
    { level: 4, name: 'Custom Loop (Water)', cost: 55000, reqLvl: 18, cap: 4, desc: 'Cooling Capacity: 4' },
    { level: 5, name: 'Liquid Nitrogen (LN2)', cost: 180000, reqLvl: 28, cap: 5, desc: 'Cooling Capacity: 5' },
    { level: 6, name: 'Absolute Zero Chamber', cost: 800000, reqLvl: 40, cap: 6, desc: 'Cooling Capacity: 6' },
  ],
  network: [
    { level: 1, name: 'Dial-Up Modem', cost: 0, reqLvl: 1, speed: 6000, desc: 'Painfully slow scanning.' },
    { level: 2, name: 'DSL Broadband', cost: 6000, reqLvl: 5, speed: 4000, desc: 'Standard speed.' },
    { level: 3, name: 'Fiber Optic Gigabit', cost: 25000, reqLvl: 12, speed: 2000, desc: 'Fast scanning.' },
    { level: 4, name: 'Military Uplink', cost: 100000, reqLvl: 25, speed: 500, desc: 'Near-instant scan.' },
  ],
  gpu: [
    { level: 0, name: 'Integrated Graphics', cost: 0, reqLvl: 1, income: 0, desc: 'No passive income.' },
    { level: 1, name: 'GTX 1060 (Used)', cost: 5000, reqLvl: 4, income: 2, desc: '$2 / sec mining.' },
    { level: 2, name: 'RTX 3080 Ti', cost: 20000, reqLvl: 10, income: 10, desc: '$10 / sec mining.' },
    { level: 3, name: 'Mining Rig (6x GPU)', cost: 80000, reqLvl: 20, income: 50, desc: '$50 / sec mining.' },
    { level: 4, name: 'ASIC Farm Warehouse', cost: 500000, reqLvl: 35, income: 300, desc: '$300 / sec mining.' },
  ]
};

// Ajout de nouveaux softwares tactiques
export const SOFTWARE_CATALOG = [
    { id: 'wiper_basic', name: 'Log Cleaner v1', cost: 2000, desc: 'Reduces Trace by 25%.', type: 'consumable', effect: 'trace_down_30' },
    { id: 'wiper_pro', name: 'Military Grade Wiper', cost: 8000, desc: 'Reduces Trace by 60%.', type: 'consumable', effect: 'trace_down_60' },
    { id: 'ip_spoofer', name: 'IP Spoofer', cost: 15000, desc: 'Trace builds up 50% slower for 1 hack.', type: 'consumable', effect: 'buff_stealth' }, // À implémenter dans la logique
    { id: 'botnet_rent', name: 'Rent Botnet (1h)', cost: 50000, desc: 'Auto-completes 1st command.', type: 'consumable', effect: 'buff_autotype' } // À implémenter
];

export const DIFFICULTY_CONFIG = {
  // Récompenses drastiquement réduites, temps réduit
  'Script Kiddie': { color: 'text-emerald-400', time: 25, steps: 4, reqCpu: 1, xp: 50 },
  'Competent': { color: 'text-blue-400', time: 22, steps: 6, reqCpu: 2, xp: 150 },
  'Dangerous': { color: 'text-yellow-400', time: 18, steps: 10, reqCpu: 3, xp: 500 },
  'Elite': { color: 'text-orange-500', time: 15, steps: 14, reqCpu: 4, xp: 1500 },
  'Legendary': { color: 'text-purple-400', time: 12, steps: 20, reqCpu: 5, xp: 5000 }
};

export const generateMissionList = (count = 6, playerLvl = 1) => {
  const missions = [];
  
  // Liste enrichie et plus "Lore-friendly"
  const corps = [
    "Arasaka Corp", "Militech Intl", "Biotechnica", "Kang Tao", "Nusa Gov", "SovOil Energy", 
    "E Corp", "Massive Dynamic", "Weyland-Yutani", "Tyrell Corp", "Cyberdyne Systems", 
    "Umbrella Corp", "Aperture Science", "Black Mesa", "SCP Foundation", "Stark Ind"
  ];
  
  const nodes = ["Mainframe", "Database", "Proxy", "Gateway", "Firewall", "Subnet", "Workstation", "Cloud Storage"];
  const diffs = Object.keys(DIFFICULTY_CONFIG);

  // BOSS SPAWN (Tous les 5 niveaux)
  if (playerLvl > 0 && playerLvl % 5 === 0) {
      missions.push({
          id: `BOSS_${Math.random()}`,
          name: "NSA_PRISM_CORE_ROOT",
          ip: "192.168.0.1 [TOP SECRET]",
          difficulty: 'Legendary',
          reqCpu: 5,
          budget: 25000 * (playerLvl / 5), // Récompense Boss réduite mais toujours élevée
          isBoss: true
      });
  }

  for (let i = 0; i < count; i++) {
    let rand = Math.random();
    
    // Logique de progression plus lente
    let diffIndex = 0;
    if (playerLvl < 5) diffIndex = rand > 0.9 ? 1 : 0; // Principalement Script Kiddie au début
    else if (playerLvl < 10) diffIndex = rand > 0.7 ? 2 : rand > 0.3 ? 1 : 0;
    else if (playerLvl < 20) diffIndex = rand > 0.6 ? 3 : rand > 0.3 ? 2 : 1;
    else diffIndex = Math.floor(Math.random() * 4); // Up to Elite

    const diffName = diffs[diffIndex];
    if(diffName === 'Legendary') continue; // Boss uniquement via logique spéciale

    const config = DIFFICULTY_CONFIG[diffName];
    
    // Calcul du budget avec variance
    // Formule : Base (XP * 2) + Bonus aléatoire. 
    // Ex: Script Kiddie = 50xp * 2 = $100 + random.
    const baseReward = config.xp * 2; 
    const variance = baseReward * 0.4;
    const finalBudget = Math.floor(baseReward + (Math.random() * variance));

    missions.push({
      id: Math.random().toString(36).substr(2, 9),
      name: `${corps[Math.floor(Math.random() * corps.length)]}_${nodes[Math.floor(Math.random() * nodes.length)]}`,
      ip: `10.${Math.floor(Math.random() * 255)}.${Math.floor(Math.random() * 255)}.X`,
      difficulty: diffName,
      reqCpu: config.reqCpu,
      budget: finalBudget,
      isBoss: false
    });
  }
  return missions;
};

export const GAME_VERSION = "v0.6.0 (Alpha)";
export const GITHUB_URL = "https://github.com/ton-pseudo/cyberos"; // Remplace par ton lien réel