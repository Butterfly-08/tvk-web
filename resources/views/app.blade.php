<!doctype html>
<html lang="en" class="scroll-smooth">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>TVK Community &amp; Poster Hub | Equality, Education &amp; Public Welfare</title>

    <meta
      name="description"
      content="Independent TVK community showcase and poster hub powered by RabbitQR — sharing bilingual posters, public-welfare perspectives, and Tamil Nadu development stories."
    />
    <meta
      name="keywords"
      content="TVK Poster App, Tamil Nadu, Community Hub, Public Welfare, Education, RabbitQR"
    />
    <meta name="robots" content="index, follow, max-image-preview:large" />
    <meta name="theme-color" content="#FFFFFF" />
    <link rel="icon" type="image/jpeg" href="/tvk-logo.jpg" />
    <link rel="canonical" href="{{ url()->current() }}" />

    <meta property="og:type" content="website" />
    <meta property="og:site_name" content="TVK Community &amp; Poster Hub" />
    <meta property="og:title" content="TVK Community &amp; Poster Hub | Equality, Education &amp; Public Welfare" />
    <meta
      property="og:description"
      content="Independent TVK community showcase and poster hub powered by RabbitQR — sharing bilingual posters and public-welfare stories."
    />
    <meta property="og:url" content="{{ url()->current() }}" />
    <meta property="og:locale" content="en_IN" />
    <meta property="og:locale:alternate" content="ta_IN" />

    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content="TVK Community &amp; Poster Hub | Equality, Education &amp; Public Welfare" />
    <meta
      name="twitter:description"
      content="Independent TVK community showcase and poster hub powered by RabbitQR — sharing bilingual posters and public-welfare stories."
    />

    @php
      $tvkSchema = [
          '@context' => 'https://schema.org',
          '@type' => 'WebSite',
          'name' => 'TVK Community & Poster Hub',
          'alternateName' => ['TVK Poster Hub', 'தமிழக வெற்றிக் கழகம் சமூகத் தளம்'],
          'url' => url('/'),
      ];
    @endphp
    <script type="application/ld+json">{!! json_encode($tvkSchema, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES) !!}</script>

    <link rel="preconnect" href="https://fonts.googleapis.com" />
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
    <link
      href="https://fonts.googleapis.com/css2?family=Hind+Madurai:wght@400;500;600;700&family=Inter:wght@400;500;600;700;800&family=Montserrat:wght@600;700;800;900&family=Noto+Sans+Tamil:wght@400;500;600;700;800;900&display=swap"
      rel="stylesheet"
    />

    @viteReactRefresh
    @vite(['resources/css/global.css', 'resources/js/main.jsx'])
  </head>
  <body class="bg-white text-neutral-900 antialiased selection:bg-[#C8102E] selection:text-white">
    <div id="root"></div>
  </body>
</html>
