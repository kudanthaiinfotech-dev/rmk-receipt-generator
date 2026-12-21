import Swal from 'sweetalert2';

export const showSuccessAlert = (title, text = '') =>
  Swal.fire({
    icon: 'success',
    title,
    text,
    confirmButtonColor: '#1D4ED8',
    confirmButtonText: 'OK',
  });

export const showErrorAlert = (title, text = '') =>
  Swal.fire({
    icon: 'error',
    title,
    text,
    confirmButtonColor: '#0B1F4B',
    confirmButtonText: 'OK',
  });

export const showConfirmAlert = async ({
  title = 'Are you sure?',
  text = '',
  confirmText = 'Yes, proceed',
  cancelText = 'Cancel',
  isDanger = false,
}) => {
  const result = await Swal.fire({
    icon: isDanger ? 'warning' : 'question',
    title,
    text,
    showCancelButton: true,
    confirmButtonColor: isDanger ? '#DC2626' : '#1D4ED8',
    cancelButtonColor: '#64748B',
    confirmButtonText: confirmText,
    cancelButtonText: cancelText,
    reverseButtons: true,
  });
  return result.isConfirmed;
};
