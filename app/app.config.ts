// Site configuration ported from Lightbi V3 `exampleSite/hugo.toml`
// plus the social icon definitions from `data/lightbi/social.toml`.
export default defineAppConfig({
  baseURL: 'https://lightbi-beta-demo.netlify.app/',
  languageCode: 'en',
  title: 'Lightbi',
  summaryLength: 30,

  params: {
    selfHosted: true,
    mainSections: ['posts'],
    dateFormat: '02 January 2006',
    comments: false,
    // Google Analytics measurement ID (hugo.toml: commented out = disabled).
    googleAnalytics: '',
    // Disqus: set a shortname to enable (with params.comments = true).
    disqusShortname: '',
    delayDisqus: true,
    readingTime: false,
    wordCount: false,
    hideAuthor: false,
    useHLJS: true,
    socialShare: true,
    delayDisqus: true,
    showRelatedPosts: true,
    relatedContentLimit: 3,
    gcse: false,
    lastmod: false,
    rss: true,
    description: 'Your can add your website description here.',
    previewCardImagePlacement: 'bottom',
    hidePostImage: false,
    showPostImage: true,
    toc: true,
    tagSubtitle: "Here, you’ll discover the latest notes that explore new insights, and unique perspectives on the world.",
    homepageLayout: 'profile',
    profileWelcomeHeading: "Hi I'm Lightbi",
    profileWelcomeSubHeading: 'Welcome to my digital garden!',
    profileShortbio: "I’m passionate about the web platform and love creating for the web. Here, you'll find a mix of long essays, quick notes, and personal reflections on what I’ve learned throughout my journey.",
    profileExploreText: "If you're new here, feel free to explore the website by clicking the below button.",
    profilePhoto: 'img/profile/home-profile-pic.jpg',
  },

  pagination: { pagerSize: 9 },

  // Section index frontmatter from exampleSite/content/notes/_index.md
  // (the posts section has no _index.md in the example site).
  sections: {
    notes: { title: 'Notes', subtitle: 'Your musings or reading notes' },
  },

  sitemap: { changefreq: 'monthly', priority: 0.5, filename: 'sitemap.xml' },

  author: {
    name: 'Bino Kochumol Varghese',
    website: 'https://www.binovarghese.com/',
    authorInfo: 'Give everything for your dreams.',
    authorPostImage: '/img/author-post-img.jpg',
    facebook: 'username',
    instagram: 'username',
    youtube: 'user/username',
    twitter: 'username',
    linkedin: 'username',
    github: 'username',
    threads: 'username',
    gitlab: 'username',
    reddit: 'username',
    stackoverflow: 'users/XXXXXXX/username',
    snapchat: 'username',
    spotify: 'username',
    paypal: 'username',
    telegram: 'username',
    mastodon: 'url',
    slack: 'username',
  },

  socialIcons: [
    {
        "id": "email",
        "url": "mailto:%s",
        "title": "Email me",
        "icon": "bi bi-envelope"
    },
    {
        "id": "facebook",
        "url": "https://www.facebook.com/%s",
        "title": "Facebook",
        "icon": "bi bi-facebook"
    },
    {
        "id": "github",
        "url": "https://github.com/%s",
        "title": "GitHub",
        "icon": "bi bi-github"
    },
    {
        "id": "gitlab",
        "url": "https://gitlab.com/%s",
        "title": "GitLab",
        "icon": "bi bi-gitlab"
    },
    {
        "id": "bitbucket",
        "url": "https://bitbucket.org/%s",
        "title": "Bitbucket",
        "icon": "bi bi-bitbucket"
    },
    {
        "id": "twitter",
        "url": "https://twitter.com/%s",
        "title": "Twitter",
        "icon": "bi bi-twitter-x"
    },
    {
        "id": "slack",
        "url": "https://%s.slack.com/",
        "title": "Slack",
        "icon": "bi bi-slack"
    },
    {
        "id": "reddit",
        "url": "https://reddit.com/u/%s",
        "title": "Reddit",
        "icon": "bi bi-reddit"
    },
    {
        "id": "linkedin",
        "url": "https://linkedin.com/in/%s",
        "title": "LinkedIn",
        "icon": "bi bi-linkedin"
    },
    {
        "id": "xing",
        "url": "https://www.xing.com/profile/%s",
        "title": "Xing",
        "icon": "bi bi-xing"
    },
    {
        "id": "stackoverflow",
        "url": "https://stackoverflow.com/%s",
        "title": "StackOverflow",
        "icon": "bi bi-stack-overflow"
    },
    {
        "id": "snapchat",
        "url": "https://www.snapchat.com/add/%s",
        "title": "Snapchat",
        "icon": "bi bi-snapchat"
    },
    {
        "id": "instagram",
        "url": "https://www.instagram.com/%s",
        "title": "Instagram",
        "icon": "bi bi-instagram"
    },
    {
        "id": "youtube",
        "url": "https://www.youtube.com/%s",
        "title": "Youtube",
        "icon": "bi bi-youtube"
    },
    {
        "id": "soundcloud",
        "url": "https://soundcloud.com/%s",
        "title": "SoundCloud",
        "icon": "bi bi-soundcloud"
    },
    {
        "id": "spotify",
        "url": "https://open.spotify.com/user/%s",
        "title": "Spotify",
        "icon": "bi bi-spotify"
    },
    {
        "id": "bandcamp",
        "url": "https://%s.bandcamp.com/",
        "title": "Bandcamp",
        "icon": "bi bi-bandcamp"
    },
    {
        "id": "itchio",
        "url": "https://itch.io/profile/%s",
        "title": "Itch.io",
        "icon": "fas fa-gamepad"
    },
    {
        "id": "keybase",
        "url": "https://keybase.io/%s",
        "title": "Keybase",
        "icon": "bi bi-keybase"
    },
    {
        "id": "vk",
        "url": "https://vk.com/%s",
        "title": "VK",
        "icon": "bi bi-vk"
    },
    {
        "id": "paypal",
        "url": "https://paypal.me/%s",
        "title": "PayPal",
        "icon": "bi bi-paypal"
    },
    {
        "id": "telegram",
        "url": "https://telegram.me/%s",
        "title": "Telegram",
        "icon": "bi bi-telegram"
    },
    {
        "id": "500px",
        "url": "https://500px.com/%s",
        "title": "500px",
        "icon": "bi bi-500px"
    },
    {
        "id": "codepen",
        "url": "https://codepen.io/%s",
        "title": "CodePen",
        "icon": "bi bi-codepen"
    },
    {
        "id": "kaggle",
        "url": "https://www.kaggle.com/%s",
        "title": "kaggle",
        "icon": "bi bi-kaggle"
    },
    {
        "id": "mastodon",
        "url": "https://%s",
        "title": "Mastodon",
        "icon": "bi bi-mastodon"
    },
    {
        "id": "weibo",
        "url": "https://weibo.com/%s",
        "title": "Weibo",
        "icon": "bi bi-weibo"
    }
],

  menu: {
    main: [
      { name: 'Home', url: '/', weight: 1 },
      { name: 'Blog', url: '/posts/', weight: 2 },
      { name: 'Notes', url: '/notes/', weight: 3 },
      { name: 'Tags', url: '/tags/', weight: 4 },
      { name: 'About', url: '/about/', weight: 6 },
    ],
  },
})
