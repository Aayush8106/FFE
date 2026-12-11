
export const apiData = {
  hero: {
    badge: "Developer Documentation",
    title: "API Documentation",
    description:
      "Integrate media uploads and file management into your applications using our API.",
  },

  sections: [
    {
      id: 1,
      title: "Getting Started",
      description:
        "Learn how to get started with our media hosting API.",
      content: [
        "Create an account to get access to your API key.",
        "Include your API key in requests that require authentication.",
        "Use the API endpoints to upload and manage your media files.",
      ],
    },
    {
      id: 2,
      title: "Authentication",
      description:
        "Authenticate your API requests using your API key.",
      endpoint: "Authorization: Bearer YOUR_API_KEY",
      code: `fetch("https://your-domain.com/api/v1/upload", {
  headers: {
    Authorization: "Bearer YOUR_API_KEY"
  }
});`,
    },
    {
      id: 3,
      title: "Upload Media",
      description:
        "Upload an image or video to your account.",
      method: "POST",
      endpoint: "/api/v1/upload",
      request: `const formData = new FormData();
formData.append("file", file);

const response = await fetch(
  "https://your-domain.com/api/v1/upload",
  {
    method: "POST",
    headers: {
      Authorization: "Bearer YOUR_API_KEY"
    },
    body: formData
  }
);

const data = await response.json();`,
      response: `{
  "success": true,
  "message": "File uploaded successfully",
  "data": {
    "id": "media_12345",
    "url": "https://your-domain.com/media/media_12345"
  }
}`,
    },
    {
      id: 4,
      title: "Get Media",
      description:
        "Retrieve information about an uploaded media file.",
      method: "GET",
      endpoint: "/api/v1/media/:id",
      response: `{
  "success": true,
  "data": {
    "id": "media_12345",
    "url": "https://your-domain.com/media/media_12345",
    "type": "image"
  }
}`,
    },
    {
      id: 5,
      title: "Error Responses",
      description:
        "The API returns appropriate error responses when a request fails.",
      response: `{
  "success": false,
  "message": "Unauthorized",
  "statusCode": 401
}`,
    },
  ],
};