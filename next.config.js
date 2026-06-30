/** @type {import('next').NextConfig} */
const isProd = process.env.NODE_ENV === 'production';

const nextConfig = {
  output: 'export',
  trailingSlash: true,
  // Replace 'des-agency' with your actual GitHub repo name
  basePath: isProd ? '/des-agency' : '',
  images: {
    unoptimized: true,
  },
};

module.exports = nextConfig;
