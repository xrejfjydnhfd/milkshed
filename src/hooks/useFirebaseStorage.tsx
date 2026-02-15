import { useState } from 'react';
import { ref, uploadBytes, getDownloadURL, deleteObject } from 'firebase/storage';
import { storage } from '@/lib/firebase';

export function useFirebaseStorage() {
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const uploadImage = async (
    file: File, 
    path: string, 
    filename?: string
  ): Promise<string> => {
    try {
      setUploading(true);
      setError(null);
      
      const name = filename || `${Date.now()}_${file.name}`;
      const storageRef = ref(storage, `${path}/${name}`);
      
      await uploadBytes(storageRef, file);
      const downloadURL = await getDownloadURL(storageRef);
      
      return downloadURL;
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : 'Failed to upload image';
      setError(message);
      throw err;
    } finally {
      setUploading(false);
    }
  };

  const uploadProductImage = async (sellerId: string, file: File): Promise<string> => {
    return uploadImage(file, `products/${sellerId}`);
  };

  const uploadProfileImage = async (userId: string, file: File): Promise<string> => {
    return uploadImage(file, `profiles/${userId}`, 'avatar');
  };

  const uploadSellerLogo = async (sellerId: string, file: File): Promise<string> => {
    return uploadImage(file, `sellers/${sellerId}`, 'logo');
  };

  const deleteImage = async (imageUrl: string) => {
    try {
      setError(null);
      const imageRef = ref(storage, imageUrl);
      await deleteObject(imageRef);
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : 'Failed to delete image';
      setError(message);
      throw err;
    }
  };

  return {
    uploading,
    error,
    uploadImage,
    uploadProductImage,
    uploadProfileImage,
    uploadSellerLogo,
    deleteImage,
  };
}
