// config/plugins.ts
export default {
  "cloudinary-media-library": {
    enabled: true,
    config: {
      cloudName: "salman-1",
      apiKey: "146265523997576",
      encryptionKey: "94c4d99a44f32405d049e20fe8fec2ce",
    },
  },
  upload: {
    config: {
      provider: "cloudinary",
      providerOptions: {
        cloud_name: "salman-1",
        api_key: "146265523997576",
        api_secret: "qxHOZM-8Cwwz86RH6CnoMaK6Z-Q", // Must be here!
      },
      actionOptions: {
        upload: {},
        delete: {},
      },
    },
  },
};
