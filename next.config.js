/** @type {import('next').NextConfig} */
const nextConfig = {
    images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'wmznjqxluevkmskrfiph.supabase.co', // Replace with your image domain (e.g., '://unsplash.com')
        port: '',
        pathname: '/**', // Allows all image paths from this domain
      },
      {
        protocol: 'https',
        hostname: 'lh3.googleusercontent.com', // Replace with your image domain (e.g., '://unsplash.com')
        port: '',
        pathname: '/**', // Allows all image paths from this domain
      }
    ],
  },
};

export default nextConfig;
