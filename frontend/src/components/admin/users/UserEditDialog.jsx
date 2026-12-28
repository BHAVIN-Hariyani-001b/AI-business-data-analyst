import { useState } from "react";
import {
  Button,
  CircularProgress,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  FormControl,
  InputLabel,
  MenuItem,
  Select,
  TextField,
} from "@mui/material";
import { getUsername } from "./userUtils.js";

const UserEditDialog = ({ isOwnAccount, onClose, onSave, user }) => {
  const [form, setForm] = useState(() => ({
    username: user ? getUsername(user) : "",
    email: user?.email || "",
    role: user?.role || "user",
  }));
  const [isSaving, setIsSaving] = useState(false);

  const submit = async (event) => {
    event.preventDefault();
    if (isSaving) return;
    setIsSaving(true);
    let saved = false;
    try {
      saved = await onSave({
        username: form.username.trim(),
        email: form.email.trim(),
        role: form.role,
      });
    } finally {
      setIsSaving(false);
    }
    if (saved) onClose();
  };

  return (
    <Dialog
      fullWidth
      maxWidth="sm"
      onClose={() => {
        if (!isSaving) onClose();
      }}
      open={Boolean(user)}
    >
      <form onSubmit={submit}>
        <DialogTitle className="!font-display !font-semibold">
          Update user profile
        </DialogTitle>
        <DialogContent className="!grid !gap-4 !pt-2">
          <TextField
            autoFocus
            fullWidth
            label="Full name"
            onChange={(event) =>
              setForm((current) => ({ ...current, username: event.target.value }))
            }
            required
            value={form.username}
          />
          <TextField
            fullWidth
            label="Email address"
            onChange={(event) =>
              setForm((current) => ({ ...current, email: event.target.value }))
            }
            required
            type="email"
            value={form.email}
          />
          <FormControl fullWidth>
            <InputLabel id="user-role-label">Role</InputLabel>
            <Select
              disabled={isOwnAccount}
              label="Role"
              labelId="user-role-label"
              onChange={(event) =>
                setForm((current) => ({ ...current, role: event.target.value }))
              }
              value={form.role}
            >
              <MenuItem value="user">User</MenuItem>
              <MenuItem value="admin">Admin</MenuItem>
            </Select>
          </FormControl>
          {isOwnAccount && (
            <p className="text-xs leading-5 text-slate-500">
              Your own role cannot be changed.
            </p>
          )}
        </DialogContent>
        <DialogActions className="!px-6 !pb-5">
          <Button disabled={isSaving} onClick={onClose} variant="outlined">
            Cancel
          </Button>
          <Button
            disabled={isSaving}
            startIcon={
              isSaving ? <CircularProgress color="inherit" size={16} /> : null
            }
            type="submit"
            variant="contained"
          >
            {isSaving ? "Saving..." : "Save changes"}
          </Button>
        </DialogActions>
      </form>
    </Dialog>
  );
};

export default UserEditDialog;
