import {
  ContainerBuilder,
  TextDisplayBuilder,
  ActionRowBuilder,
  ButtonBuilder,
  ButtonStyle,
  StringSelectMenuBuilder,
  EmbedBuilder,
  MessageFlags
} from 'discord.js';

export const BRAND = {
  name: 'GAMING CONTROL CENTER',
  accent: 0x22D3EE,   // Cyan
  success: 0x10B981,  // Green
  danger: 0xEF4444,   // Red
  warning: 0xF59E0B   // Amber
};

export function buildXpBar(xp) {
  const level = Math.floor(0.1 * Math.sqrt(xp));
  const curXp = Math.pow(level / 0.1, 2);
  const nextXp = Math.pow((level + 1) / 0.1, 2);
  const pct = Math.max(0, Math.min(1, (xp - curXp) / Math.max(1, nextXp - curXp)));
  const filled = Math.round(pct * 10);
  return `\`[${'█'.repeat(filled)}${'░'.repeat(10 - filled)}] ${Math.round(pct * 100)}%\` (${xp.toLocaleString()} / ${Math.ceil(nextXp).toLocaleString()} XP)`;
}

export function buildControlCenterPayload({ humanCount = 33, activeSquads = 0, eventsCount = 0 } = {}) {
  const container = new ContainerBuilder()
    .setAccentColor(BRAND.accent)
    .addTextDisplayComponents(
      new TextDisplayBuilder().setContent(
        `## PLAYER CONTROL CENTER\nPlay. Connect. Compete.\n\n**Players:** \`${humanCount}\`  •  **Active squads:** \`${activeSquads}\`  •  **Events:** \`${eventsCount}\``
      )
    )
    .addActionRowComponents(
      new ActionRowBuilder().addComponents(
        new StringSelectMenuBuilder()
          .setCustomId('cc_nav_select')
          .setPlaceholder('Explore features...')
          .addOptions(
            { label: 'Find Squad / LFG', value: 'find_squad', description: 'Create or join a gaming squad', emoji: '🎮' },
            { label: 'My Profile & Points', value: 'my_profile', description: 'View your level, XP & progress', emoji: '👤' },
            { label: 'Leaderboard', value: 'leaderboard', description: 'Top active community members', emoji: '🏆' },
            { label: 'PC Builder (INR)', value: 'pc_builder', description: 'Budget PC build recommendations', emoji: '🖥️' },
            { label: 'Support & Reports', value: 'support', description: 'Open a private ticket with Staff', emoji: '🎫' }
          )
      )
    )
    .addActionRowComponents(
      new ActionRowBuilder().addComponents(
        new ButtonBuilder().setCustomId('cc_find_squad_btn').setLabel('Find Squad').setStyle(ButtonStyle.Primary),
        new ButtonBuilder().setCustomId('check_my_points').setLabel('My Profile').setStyle(ButtonStyle.Secondary),
        new ButtonBuilder().setCustomId('check_leaderboard').setLabel('Leaderboard').setStyle(ButtonStyle.Secondary)
      )
    )
    .addActionRowComponents(
      new ActionRowBuilder().addComponents(
        new ButtonBuilder().setCustomId('cc_open_pc_builder').setLabel('PC Builder').setStyle(ButtonStyle.Secondary),
        new ButtonBuilder().setCustomId('cc_events_btn').setLabel('Events').setStyle(ButtonStyle.Secondary),
        new ButtonBuilder().setCustomId('ticket_open_support').setLabel('Support').setStyle(ButtonStyle.Secondary)
      )
    );

  return {
    flags: MessageFlags.IsComponentsV2,
    components: [container]
  };
}

export function buildWelcomePanelPayload() {
  const container = new ContainerBuilder()
    .setAccentColor(BRAND.accent)
    .addTextDisplayComponents(
      new TextDisplayBuilder().setContent(
        `## ${BRAND.name}\nPlay together. Find your squad. Level up.\nIndia's gaming and PC hardware community.\n\n**Get started**\n📖 Read the community rules.\n🛡️ Complete member verification.\n🎮 Explore your gaming dashboard.`
      )
    )
    .addActionRowComponents(
      new ActionRowBuilder().addComponents(
        new ButtonBuilder().setCustomId('welcome_get_started').setLabel('Get Started').setStyle(ButtonStyle.Primary),
        new ButtonBuilder().setLabel('Rules').setStyle(ButtonStyle.Link).setURL('https://discord.com/channels/924325170972340264/924522829490323516'),
        new ButtonBuilder().setCustomId('verify_help_btn').setLabel('Help').setStyle(ButtonStyle.Secondary)
      )
    );

  return {
    flags: MessageFlags.IsComponentsV2,
    components: [container]
  };
}

export function buildHardwareDealCard({ id, title, price, origPrice, discount, merchant, url, thumbnail }) {
  const embed = new EmbedBuilder()
    .setColor(BRAND.success)
    .setAuthor({ name: `GEAR RADAR / INDIA • ${merchant}` })
    .setTitle(title.slice(0, 120))
    .setDescription(`**₹${price}** ~~₹${origPrice}~~  •  **${discount}% OFF**\nIn Stock • ${merchant} • Verified INR Price`)
    .setFooter({ text: `${BRAND.name} • Hardware Deals` })
    .setTimestamp();

  if (thumbnail) embed.setThumbnail(thumbnail);

  const row = new ActionRowBuilder().addComponents(
    new ButtonBuilder().setLabel('View Deal').setStyle(ButtonStyle.Link).setURL(url),
    new ButtonBuilder().setCustomId(`deal_save_${id}`).setLabel('Save Deal').setStyle(ButtonStyle.Secondary),
    new ButtonBuilder().setCustomId(`deal_expired_${id}`).setLabel('Report Expired').setStyle(ButtonStyle.Danger)
  );

  return { embeds: [embed], components: [row] };
}

export function buildSteamDealCard({ id, name, origPrice, salePrice, discount, headerImage }) {
  const embed = new EmbedBuilder()
    .setColor(BRAND.accent)
    .setAuthor({ name: `STEAM INDIA • ${discount}% OFF` })
    .setTitle(name.slice(0, 120))
    .setDescription(`**${salePrice} INR** ~~${origPrice}~~  •  **-${discount}% OFF**\nSteam India Store (Verified INR)`)
    .setImage(headerImage)
    .setFooter({ text: `${BRAND.name} • Steam Deals` })
    .setTimestamp();

  const row = new ActionRowBuilder().addComponents(
    new ButtonBuilder().setLabel('View on Steam').setStyle(ButtonStyle.Link).setURL(`https://store.steampowered.com/app/${id}/`),
    new ButtonBuilder().setCustomId(`deal_save_steam_${id}`).setLabel('Save').setStyle(ButtonStyle.Secondary),
    new ButtonBuilder().setCustomId(`deal_expired_steam_${id}`).setLabel('Report Expired').setStyle(ButtonStyle.Danger)
  );

  return { embeds: [embed], components: [row] };
}

export function buildMemeCard({ title, url, postLink, subreddit, ups, dateKey }) {
  const embed = new EmbedBuilder()
    .setColor(BRAND.accent)
    .setTitle(title.slice(0, 120))
    .setImage(url)
    .setFooter({ text: `${BRAND.name} • r/${subreddit} • ${ups.toLocaleString()} upvotes` })
    .setTimestamp();

  const row = new ActionRowBuilder().addComponents(
    new ButtonBuilder().setCustomId(`meme_fire_${dateKey}`).setLabel('Upvote (+5 XP)').setStyle(ButtonStyle.Success),
    new ButtonBuilder().setCustomId(`meme_mid_${dateKey}`).setLabel('Downvote').setStyle(ButtonStyle.Secondary),
    new ButtonBuilder().setLabel('View Original').setStyle(ButtonStyle.Link).setURL(postLink)
  );

  return { embeds: [embed], components: [row] };
}

export function buildPcBuilderPayload(budgetKey = '75k') {
  const builds = {
    '45k': { label: '₹45,000 • 1080p Esport Rig', cpu: 'Ryzen 5 5500 (~₹8,200)', gpu: 'RX 6600 8GB (~₹19,500)', ram: '16GB DDR4 3200MHz (~₹3,400)', ssd: '500GB NVMe (~₹3,200)', psu: '550W 80+ Bronze (~₹3,800)' },
    '75k': { label: '₹75,000 • 1080p/1440p Sweet Spot', cpu: 'Ryzen 5 7600 (~₹18,000)', gpu: 'RTX 4060 8GB (~₹28,500)', ram: '32GB DDR5 6000MHz (~₹10,000)', ssd: '1TB Gen4 NVMe (~₹5,800)', psu: '650W 80+ Bronze (~₹4,800)' },
    '110k': { label: '₹1,10,000 • 1440p High-Refresh', cpu: 'Ryzen 5 7600X (~₹20,500)', gpu: 'RX 7800 XT 16GB (~₹49,000)', ram: '32GB DDR5 6000MHz (~₹10,000)', ssd: '1TB Gen4 NVMe (~₹5,800)', psu: '750W 80+ Gold (~₹7,500)' },
    '160k': { label: '₹1,60,000+ • 4K / Creator Rig', cpu: 'Ryzen 7 7800X3D (~₹38,000)', gpu: 'RTX 4070 Ti Super (~₹78,000)', ram: '32GB DDR5 6000MHz (~₹10,000)', ssd: '2TB Gen4 NVMe (~₹11,500)', psu: '850W 80+ Gold (~₹9,500)' }
  };
  const b = builds[budgetKey] || builds['75k'];

  const embed = new EmbedBuilder()
    .setColor(BRAND.accent)
    .setTitle(`🖥️ PC Builder • ${b.label}`)
    .setDescription([
      `**CPU:** ${b.cpu}`,
      `**GPU:** ${b.gpu}`,
      `**RAM:** ${b.ram}`,
      `**SSD:** ${b.ssd}`,
      `**PSU:** ${b.psu}`,
      '',
      '*Estimated Indian street pricing (MDComputers / Vedant / Amazon IN).*'
    ].join('\n'))
    .setFooter({ text: `${BRAND.name} • Interactive PC Builder` });

  const row = new ActionRowBuilder().addComponents(
    new StringSelectMenuBuilder()
      .setCustomId('pc_builder_budget')
      .setPlaceholder('Select Budget (INR)...')
      .addOptions(
        { label: '₹45,000 (1080p Esports)', value: '45k', default: budgetKey === '45k' },
        { label: '₹75,000 (1080p/1440p)', value: '75k', default: budgetKey === '75k' },
        { label: '₹1,10,000 (1440p High)', value: '110k', default: budgetKey === '110k' },
        { label: '₹1,60,000+ (4K / Creator)', value: '160k', default: budgetKey === '160k' }
      )
  );

  return { embeds: [embed], components: [row] };
}

export function buildVerificationPanelPayload() {
  const container = new ContainerBuilder()
    .setAccentColor(BRAND.accent)
    .addTextDisplayComponents(
      new TextDisplayBuilder().setContent(
        `## Member Verification\nWelcome to **${BRAND.name}**.\nComplete verification to unlock the community.\n\n🛡️ Private verification\n⏱️ Quick setup\n🔒 Your personal information stays private`
      )
    )
    .addActionRowComponents(
      new ActionRowBuilder().addComponents(
        new ButtonBuilder().setCustomId('verify_start_btn').setLabel('Start Verification').setStyle(ButtonStyle.Primary),
        new ButtonBuilder().setCustomId('verify_status_btn').setLabel('Check Status').setStyle(ButtonStyle.Secondary),
        new ButtonBuilder().setCustomId('verify_help_btn').setLabel('Help').setStyle(ButtonStyle.Secondary)
      )
    );

  return {
    flags: MessageFlags.IsComponentsV2,
    components: [container]
  };
}
