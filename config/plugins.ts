export default ({ env }) => {
  // Cloudinary is used only when its credentials are set. Otherwise Strapi keeps
  // its default provider (local disk in dev, Strapi Cloud storage when deployed there).
  const useCloudinary = Boolean(env('CLOUDINARY_NAME') && env('CLOUD_API_KEY') && env('CLOUD_SECRET_KEY'));

  return {
    upload: {
      config: {
        sizeLimit: 250 * 1024 * 1024, // 250 MB
        ...(useCloudinary && {
          provider: 'cloudinary',
          providerOptions: {
            cloud_name: env('CLOUDINARY_NAME'),
            api_key: env('CLOUD_API_KEY'),
            api_secret: env('CLOUD_SECRET_KEY'),
          },
          actionOptions: {
            upload: {},
            uploadStream: {},
            delete: {},
          },
        }),
      },
    },
  };
};
