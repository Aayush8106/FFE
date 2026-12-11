export const dashboardData = {
  hero: {
    title: "Dashboard",
    description: "Welcome back! Here's an overview of your media storage.",
  },

  storage: {
    title: "Storage Usage",
    used: "250 MB",
    total: "1 GB",
    percentage: 25,
  },

  statistics: [
    {
      id: 1,
      title: "Total Files",
      value: 24,
    },
    {
      id: 2,
      title: "Images",
      value: 18,
    },
    {
      id: 3,
      title: "Videos",
      value: 6,
    },
  ],

  quickActions: [
    {
      id: 1,
      title: "Upload Media",
      description: "Upload a new image or video.",
      button: "Upload Now",
    },
    {
      id: 2,
      title: "My Media",
      description: "View and manage your uploaded files.",
      button: "View Media",
    },
  ],

  recentUploads: {
    title: "Recent Uploads",
    button: "View All",
    items: [
      {
        id: 1,
        name: "profile-image.jpg",
        type: "Image",
        size: "2.5 MB",
        date: "Today",
      },
      {
        id: 2,
        name: "demo-video.mp4",
        type: "Video",
        size: "15 MB",
        date: "Yesterday",
      },
      {
        id: 3,
        name: "banner.png",
        type: "Image",
        size: "1.8 MB",
        date: "Yesterday",
      },
    ],
  },
};
