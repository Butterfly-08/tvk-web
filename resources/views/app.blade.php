<!doctype html>
<html lang="en" class="scroll-smooth">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>TVK | Tamilaga Vettri Kazhagam — White, Red &amp; Gold Digital Poster</title>

    <!-- Primary SEO Meta Tags -->
    <meta
      name="description"
      content="Explore the Tamilaga Vettri Kazhagam (TVK) digital poster experience in White, Crimson Red, and Royal Gold — vision, flag showcase, blog, and gallery. மக்களுக்காக... மக்களுடன்..."
    />
    <meta
      name="keywords"
      content="Tamilaga Vettri Kazhagam, TVK, தமிழக வெற்றிக் கழகம், Digital Poster, Tamil Nadu, மக்களுக்காக மக்களுடன், TVK Flag, TVK Blog"
    />
    <meta name="author" content="Tamilaga Vettri Kazhagam Digital Poster" />
    <meta name="robots" content="index, follow, max-image-preview:large" />
    <meta name="theme-color" content="#D71920" />
    <link rel="canonical" href="{{ url()->current() }}" />

    <!-- Open Graph / Facebook -->
    <meta property="og:type" content="website" />
    <meta property="og:site_name" content="Tamilaga Vettri Kazhagam (TVK)" />
    <meta property="og:title" content="TVK | Tamilaga Vettri Kazhagam — White, Red &amp; Gold Digital Poster" />
    <meta
      property="og:description"
      content="Explore the Tamilaga Vettri Kazhagam (TVK) digital poster experience in White, Crimson Red, and Royal Gold — vision, flag showcase, blog, and gallery."
    />
    <meta property="og:url" content="{{ url()->current() }}" />
    <meta property="og:locale" content="en_IN" />
    <meta property="og:locale:alternate" content="ta_IN" />

    <!-- Twitter Card -->
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content="TVK | Tamilaga Vettri Kazhagam — White, Red &amp; Gold Digital Poster" />
    <meta
      name="twitter:description"
      content="Explore the Tamilaga Vettri Kazhagam (TVK) digital poster experience in White, Crimson Red, and Royal Gold."
    />

    <!-- Structured Data (JSON-LD) -->
    @php
      $tvkSchema = [
          '@context' => 'https://schema.org',
          '@type' => 'WebSite',
          'name' => 'Tamilaga Vettri Kazhagam (TVK) Digital Poster',
          'alternateName' => 'தமிழக வெற்றிக் கழகம்',
          'url' => url('/'),
          'inLanguage' => ['en', 'ta'],
          'publisher' => [
              '@type' => 'Organization',
              'name' => 'Tamilaga Vettri Kazhagam',
              'alternateName' => 'TVK',
          ],
      ];
    @endphp
    <script type="application/ld+json">{!! json_encode($tvkSchema, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES) !!}</script>

    <!-- Fonts -->
    <link rel="preconnect" href="https://fonts.googleapis.com" />
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
    <link
      href="https://fonts.googleapis.com/css2?family=Hind+Madurai:wght@400;500;600;700&family=Inter:wght@400;500;600;700;800;900&family=Montserrat:wght@600;700;800;900&family=Noto+Sans+Tamil:wght@400;500;600;700;800;900&family=Poppins:wght@400;500;600;700;800&display=swap"
      rel="stylesheet"
    />

    @viteReactRefresh
    @vite(['resources/css/global.css', 'resources/js/main.jsx'])
  </head>
  <body class="bg-[#FFFFFF] text-[#1A0808] antialiased selection:bg-[#D71920] selection:text-[#FFD600] overflow-x-hidden">
    <div id="root"></div>
  </body>
</html>
