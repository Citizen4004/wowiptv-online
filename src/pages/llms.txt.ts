import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { CATEGORIES, DEVICE_SUBPAGES, PRICING_PLANS, SITE } from '../data/site';

export const GET: APIRoute = async () => {
  const posts = (await getCollection('blog')).filter((p) => !p.data.noIndex);

  const stdCards = PRICING_PLANS.standard.cards
    .map((c) => `  - ${c.duration} (1 Device): ${c.price}${c.perMonth ? ` (${c.perMonth})` : ''}`)
    .join('\n');
  const premCards = PRICING_PLANS.premium.cards
    .map((c) => `  - ${c.duration} (1 Device): ${c.price}${c.perMonth ? ` (${c.perMonth})` : ''}`)
    .join('\n');

  const body = `# ${SITE.brandName} (${SITE.domain})

> Canadian IPTV subscription and setup resource offering Standard and Premium plans for 1 to 5 simultaneous devices, direct WhatsApp activation/support, device installation guides, and ${posts.length} bilingual Canadian IPTV knowledge-base articles.

## Core Information
- Brand: ${SITE.brandName}
- Legal Business Name: ${SITE.legalName}
- Domain: ${SITE.url}/
- Target Market: ${SITE.targetCountry}
- Sole Interactive Support & Ordering Channel: WhatsApp ${SITE.phoneDisplay} (https://wa.me/${SITE.whatsappDigits})
- Administrative Email: ${SITE.email}

## Subscription Plans (1 to 5 Devices)
### Standard Plan (+17K Worldwide Channels, +100K Movies and TV Shows, FHD & HD Channels)
${stdCards}
- Multi-device tiers available for 2, 3, 4, and 5 devices.

### Premium Plan (+33K Worldwide Channels, +120K Movies and TV Shows, 4K, FHD & HD Channels)
${premCards}
- Multi-device tiers available for 2, 3, 4, and 5 devices.

- Included on both plans: Instant Activation!, Free update (TVs and VODs), AntiFreeze Technology, TV Guide (EPG), M3U & MAG Format, 99% Uptime Servers, Worldwide Access.

## Core Pages & Device Guides
- [Homepage & Pricing](${SITE.url}/)
- [24-Hour Free Trial](${SITE.url}/free-trial/)
- [Contact WhatsApp Support](${SITE.url}/contact/)
- [Installation Guide Hub](${SITE.url}/installation-guide/)
${DEVICE_SUBPAGES.map((d) => `- [${d.name} Setup Guide](${SITE.url}/installation-guide/${d.slug}/)`).join('\n')}

## Blog Hubs (${posts.length} Guides)
- [Blog Hub](${SITE.url}/blog/)
- [All Articles Archive](${SITE.url}/blog/all-articles/)
${CATEGORIES.map((c) => `- [${c.name}](${SITE.url}/category/${c.slug}/): ${c.description}`).join('\n')}
`;

  return new Response(body, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
};
