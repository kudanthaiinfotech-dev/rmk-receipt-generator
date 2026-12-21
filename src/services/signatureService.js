
import api from './api';

// Convert signature Data URL into PNG file
const dataUrlToFile = async (dataUrl) => {
  const response = await fetch(dataUrl);
  const blob = await response.blob();

  return new File([blob], 'signature.png', {
    type: 'image/png',
  });
};

// Upload seller / buyer / admin signature
export const uploadSignature = async (dataUrl) => {
  if (!dataUrl) return null;

  const file = await dataUrlToFile(dataUrl);
  const formData = new FormData();

  formData.append('signature', file);

  const { data } = await api.post('/signatures/upload', formData, {
    headers: {
      'Content-Type': undefined,
    },
  });

  return data.signature;
};

// Save permanent authorized signature
export const saveAuthorizedSignature = async (signature) => {
  const { data } = await api.put(
    '/signatures/authorized',
    signature
  );

  return data;
};
