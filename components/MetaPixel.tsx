import Script from 'next/script';

const PIXEL_ID = process.env.NEXT_PUBLIC_META_PIXEL_ID ?? '1693954058304683';

/** Meta (Facebook) Pixel — reklam dönüşüm ve ziyaretçi analizi */
export function MetaPixel() {
  if (!PIXEL_ID) return null;

  return (
    <>
      <Script id="meta-pixel" strategy="lazyOnload">
        {`
          (function () {
            try {
              if (/^\\/(reset-password|verify-email)/.test(location.pathname)) return;
              var ua = navigator.userAgent || '';
              try { if (localStorage.getItem('kitabe_ga_optout') === '1') return; } catch (e) {}
              if (navigator.webdriver) return;
              if (/bot|crawler|spider|slurp|Keenable|ExaSearch|HeadlessChrome|PhantomJS|Puppeteer|Playwright|Scrapy|python-requests|Bytespider|GPTBot|ClaudeBot|CCBot|OAI-SearchBot|Amzn-SearchBot/i.test(ua)) return;
              !function(f,b,e,v,n,t,s)
              {if(f.fbq)return;n=f.fbq=function(){n.callMethod?
              n.callMethod.apply(n,arguments):n.queue.push(arguments)};
              if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
              n.queue=[];t=b.createElement(e);t.async=!0;
              t.src=v;s=b.getElementsByTagName(e)[0];
              s.parentNode.insertBefore(t,s)}(window, document,'script',
              'https://connect.facebook.net/en_US/fbevents.js');
              fbq('init', '${PIXEL_ID}');
              fbq('track', 'PageView');
            } catch (e) {}
          })();
        `}
      </Script>
      <noscript>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          height="1"
          width="1"
          style={{ display: 'none' }}
          src={`https://www.facebook.com/tr?id=${PIXEL_ID}&ev=PageView&noscript=1`}
          alt=""
        />
      </noscript>
    </>
  );
}
