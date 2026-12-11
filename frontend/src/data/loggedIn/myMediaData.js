
export const myMediaData = {
  hero: {
    title: "My Media",
    description: "Manage all your uploaded images and videos in one place.",
  },

  filters: ["Media"],
  actionsBySection: {
    Media: [
      { id: 'add-folder', label: 'Add Folder' },
      { id: 'upload-media', label: 'Upload Media' },
    ],
  },

  files: [
    {
      id: "media_001",
      name: "profile-image.jpg",
      type: "Image",
      size: "2.5 MB",
      date: "Nov 25, 2026",
      url: "https://example.com/media/media_001",
    },
    {
      id: "media_002",
      name: "demo-video.mp4",
      type: "Video",
      size: "15 MB",
      date: "Nov 24, 2026",
      url: "https://example.com/media/media_002",
    },
    {
      id: "media_003",
      name: "banner.png",
      type: "Image",
      size: "1.8 MB",
      date: "Nov 23, 2026",
      url: "https://example.com/media/media_003",
    },
    {
      id: "media_004",
      name: "product-image.jpg",
      type: "Image",
      size: "3.2 MB",
      date: "Nov 22, 2026",
      url: "https://example.com/media/media_004",
    },
  ],
};
