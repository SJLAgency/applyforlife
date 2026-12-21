'use client';

import Script from 'next/script';

// Zoho SalesIQ live chat, ApplyForLife brand.
//
// Verified brand binding (fetched Sep 2026):
//   brand_unique_name  : "applyforlife"
//   brand_id           : "240821000000072001"
//   portal_unique_name : "sjlinsuranceagency"   <-- the account; brands live inside it
//
// That brand_id is DIFFERENT from the sjlagency.com widget
// (brand "sjlinsuranceagency", id 240821000000002043), so chats and visitor
// insights from this site stay separated from SJL's. Do not swap this widget id
// for the SJL one.
//
// The vendor snippet must run its inline init BEFORE the loader script. We do
// that explicitly here rather than relying on two separate <Script> tags being
// ordered correctly, and we avoid dangerouslySetInnerHTML (React never executes
// scripts injected that way).

const SALESIQ_WC =
  'siq57c386bc08e10d3286e3313ae5bdacd87eaeabdc73e9f25064a94d080b4d2548';

const LOADER = `
window.$zoho = window.$zoho || {};
$zoho.salesiq = $zoho.salesiq || { ready: function () {} };
(function () {
  if (document.getElementById('zsiqscript')) return;
  var s = document.createElement('script');
  s.id = 'zsiqscript';
  s.defer = true;
  s.src = 'https://salesiq.zohopublic.com/widget?wc=${SALESIQ_WC}';
  document.body.appendChild(s);
})();
`;

export default function SalesIQ() {
  return (
    <Script id="salesiq-loader" strategy="afterInteractive">
      {LOADER}
    </Script>
  );
}
