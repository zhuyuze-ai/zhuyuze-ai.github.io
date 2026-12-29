// get the ninja-keys element
const ninja = document.querySelector('ninja-keys');

// add the home and posts menu items
ninja.data = [{
    id: "nav-about",
    title: "about",
    section: "Navigation",
    handler: () => {
      window.location.href = "/";
    },
  },{id: "nav-blog",
          title: "blog",
          description: "Notes on robot learning and embodied AI, in English and Chinese.",
          section: "Navigation",
          handler: () => {
            window.location.href = "/blog/";
          },
        },{id: "nav-photography",
          title: "photography",
          description: "Portraits and landscapes, mostly from Beijing and Hangzhou.",
          section: "Navigation",
          handler: () => {
            window.location.href = "/photography/";
          },
        },{id: "post-are-robot-use-agents-just-teleoperators",
        
          title: "Are Robot-Use Agents Just Teleoperators?",
        
        description: "No matter how powerful LLMs become, the ceiling for Robot-Use Agents (RUAs) may still be human-level teleoperation.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2026/robot-use-agents-teleoperators/";
          
        },
      },{id: "news-setting-up-my-personal-site-as-a-new-beginning-looking-forward-to-the-future-with-great-anticipation",
          title: 'Setting up my personal site as a new beginning. Looking forward to the...',
          description: "",
          section: "News",},{id: "news-started-my-internship-at-fiveages-中科第五纪-as-an-embodied-ai-research-intern",
          title: 'Started my internship at FiveAges (中科第五纪) as an Embodied AI Research Intern.',
          description: "",
          section: "News",},{id: "news-our-paper-sc-wm-a-self-correcting-world-model-with-closed-loop-feedback-for-vision-and-language-navigation-in-continuous-environments-has-been-accepted-by-icml-2026",
          title: 'Our paper “SC²-WM: A Self-Correcting World Model with Closed-Loop Feedback for Vision-and-Language Navigation...',
          description: "",
          section: "News",},{id: "news-started-as-a-visiting-student-in-computer-science-at-the-university-of-california-berkeley",
          title: 'Started as a visiting student in Computer Science at the University of California,...',
          description: "",
          section: "News",},{id: "news-one-paper-has-been-accepted-by-aaai-2027",
          title: '🎉 One paper has been accepted by AAAI 2027!',
          description: "",
          section: "News",},{id: "news-gave-an-invited-talk-spatial-intelligence-for-robot-learning-at-saturday-robotics-42-presenting-bridgevla-and-headlight-alongside-haoquan-fang",
          title: 'Gave an invited talk, “Spatial Intelligence for Robot Learning”, at Saturday Robotics #42,...',
          description: "",
          section: "News",},{
        id: 'social-email',
        title: 'email',
        section: 'Socials',
        handler: () => {
          window.open("mailto:%79%75%7A%65%7A%68%75%31%34%31@%67%6D%61%69%6C.%63%6F%6D", "_blank");
        },
      },{
        id: 'social-github',
        title: 'GitHub',
        section: 'Socials',
        handler: () => {
          window.open("https://github.com/sunrise-yuze", "_blank");
        },
      },{
        id: 'social-rss',
        title: 'RSS Feed',
        section: 'Socials',
        handler: () => {
          window.open("/feed.xml", "_blank");
        },
      },{
        id: 'social-scholar',
        title: 'Google Scholar',
        section: 'Socials',
        handler: () => {
          window.open("https://scholar.google.com/citations?user=xCZdP8wAAAAJ", "_blank");
        },
      },{
      id: 'light-theme',
      title: 'Change theme to light',
      description: 'Change the theme of the site to Light',
      section: 'Theme',
      handler: () => {
        setThemeSetting("light");
      },
    },
    {
      id: 'dark-theme',
      title: 'Change theme to dark',
      description: 'Change the theme of the site to Dark',
      section: 'Theme',
      handler: () => {
        setThemeSetting("dark");
      },
    },
    {
      id: 'system-theme',
      title: 'Use system default theme',
      description: 'Change the theme of the site to System Default',
      section: 'Theme',
      handler: () => {
        setThemeSetting("system");
      },
    },];
