import { useState } from "react";
import DeleteConfirmationDialog from "../../common/DeleteConfirmationDialog.jsx";
import { getUsername } from "./userUtils.js";

const UserRemoveDialog = ({ onClose, onConfirm, user }) => {
  const [isRemoving, setIsRemoving] = useState(false);

  const confirm = async () => {
    if (isRemoving) return;
    setIsRemoving(true);
    let removed = false;
    try {
      removed = await onConfirm();
    } finally {
      setIsRemoving(false);
    }
    if (removed) onClose();
  };

  return (
    <DeleteConfirmationDialog
      confirmLabel="Remove user"
      confirmingLabel="Removing..."
      intro="This will permanently remove"
      isDeleting={isRemoving}
      itemName={user ? getUsername(user) || user.email : ""}
      onClose={onClose}
      onConfirm={confirm}
      open={Boolean(user)}
      suffix=" from your workspace."
      title="Remove user?"
    />
  );
};

export default UserRemoveDialog;
