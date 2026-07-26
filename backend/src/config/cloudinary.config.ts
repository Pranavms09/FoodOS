import { v2 as cloudinary } from 'cloudinary';
import { env } from './env.config.js';

export function configureCloudinary(): typeof cloudinary {
  cloudinary.config({
    cloud_name: env.CLOUDINARY_CLOUD_NAME || 'foodos',
    api_key: env.CLOUDINARY_API_KEY || '',
    api_secret: env.CLOUDINARY_API_SECRET || '',
    secure: true,
  });
  return cloudinary;
}

export const cloudinaryClient = configureCloudinary();
