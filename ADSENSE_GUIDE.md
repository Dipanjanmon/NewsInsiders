# Google AdSense Integration Guide

## Ad Placements Added

I've added Google AdSense-ready ad slots throughout your website:

### Homepage
- **Top Banner** (slot: `top-banner`) - Below navbar
- **Mid-content 1** (slot: `mid-content-1`) - After Latest News section
- **Mid-content 2** (slot: `mid-content-2`) - Between Technology and Business sections
- **Mid-content 3** (slot: `mid-content-3`) - Between Business and Stock Market sections
- **Bottom Banner** (slot: `bottom-banner`) - End of page

### Article Pages
- **Article Top** (slot: `article-top`) - Below navbar
- **After Image** (slot: `article-after-image`) - After feature image
- **Mid-content** (slot: `article-mid-content`) - Middle of article (square format)
- **Bottom** (slot: `article-bottom`) - End of article

### Category Pages
- **Top Banner** - Below navbar
- **Between Articles** - After every 3 articles
- **Bottom Banner** - End of page

## How to Integrate Real Google AdSense

### Step 1: Get AdSense Approved
1. Sign up for Google AdSense at https://www.google.com/adsense
2. Add your website and wait for approval

### Step 2: Get Your Publisher ID
After approval, you'll receive a publisher ID like `ca-pub-XXXXXXXXXXXXXXXX`

### Step 3: Update the AdSlot Component
Open `src/components/AdSlot.tsx` and replace the placeholder with actual AdSense code:

\`\`\`tsx
'use client';

import { useEffect } from 'react';
import styles from './AdSlot.module.css';

interface AdSlotProps {
  format?: 'horizontal' | 'square' | 'vertical';
  slot?: string;
}

export default function AdSlot({ format = 'horizontal', slot }: AdSlotProps) {
  useEffect(() => {
    try {
      // @ts-ignore
      (window.adsbygoogle = window.adsbygoogle || []).push({});
    } catch (err) {
      console.error('AdSense error:', err);
    }
  }, []);

  return (
    <div className={\`\${styles.adSlot} \${styles[format]}\`}>
      <ins
        className="adsbygoogle"
        style={{ display: 'block' }}
        data-ad-client="ca-pub-XXXXXXXXXXXXXXXX" // Replace with your ID
        data-ad-slot={slot}
        data-ad-format="auto"
        data-full-width-responsive="true"
      />
    </div>
  );
}
\`\`\`

### Step 4: Add AdSense Script to Layout
Open `src/app/layout.tsx` and add the AdSense script in the `<head>`:

\`\`\`tsx
<Script
  async
  src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-XXXXXXXXXXXXXXXX"
  crossOrigin="anonymous"
  strategy="afterInteractive"
/>
\`\`\`

### Step 5: Test
Deploy your site and verify ads are showing correctly. It may take 24-48 hours for ads to start appearing.

## Best Practices
- Don't click your own ads
- Keep ad density reasonable (already optimized)
- Monitor performance in AdSense dashboard
- Adjust ad placements based on analytics

## Notes
- All ad slots use responsive sizing
- Ad formats are optimized for each location
- Placeholder slots are visible in development for layout testing
