import { memo, useCallback, useEffect, useMemo, useState } from "react";
import { TextField } from "@mui/material";
import { useAuth } from "@clerk/react";
import { RefreshIcon } from "@pikaicons/core-free";
import { PikaIcon } from "@pikaicons/react";
import toast from "react-hot-toast";
import ActionButton from "../../components/common/ActionButton.jsx";
import PageHeading from "../../components/dashboard/PageHeading.jsx";
import AdminUsersTable from "../../components/admin/users/AdminUsersTable.jsx";
import UserEditDialog from "../../components/admin/users/UserEditDialog.jsx";
import UserRemoveDialog from "../../components/admin/users/UserRemoveDialog.jsx";
import {
  ListUsersAPI,
  RemoveUserAPI,
  UpdateUserAPI,
} from "../../middleware/admin/users.js";
import { UserProfileAPI } from "../../middleware/auth/auth.js";
import { getErrorMessage } from "../../utils/getErrorMessage.js";
import { getUsername } from "../../components/admin/users/userUtils.js";

const Users = memo(function Users() {
  const { userId: clerkUserId } = useAuth();
  const [users, setUsers] = useState([]);
  const [adminId, setAdminId] = useState(null);
  const [search, setSearch] = useState("");
  const [isLoading, setIsLoading] = useState(true);
  const [loadError, setLoadError] = useState(false);
  const [editingUser, setEditingUser] = useState(null);
  const [deletingUser, setDeletingUser] = useState(null);

  const loadUsers = useCallback(async () => {
    setIsLoading(true);
    setLoadError(false);
    try {
      setUsers(await ListUsersAPI());
    } catch (error) {
      setLoadError(true);
      toast.error(getErrorMessage(error, "Could not load users."), {
        id: "admin-user-list-error",
      });
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    loadUsers();
  }, [loadUsers]);

  useEffect(() => {
    if (!clerkUserId) return;
    let active = true;
    UserProfileAPI()
      .then((profile) => {
        if (active) setAdminId(profile.id);
      })
      .catch((error) => {
        toast.error(getErrorMessage(error, "Could not verify your account."), {
          id: "admin-user-profile-error",
        });
      });
    return () => {
      active = false;
    };
  }, [clerkUserId]);

  const filteredUsers = useMemo(() => {
    const query = search.trim().toLowerCase();
    if (!query) return users;
    return users.filter((user) =>
      [getUsername(user), user.email, user.role]
        .filter(Boolean)
        .some((value) => value.toLowerCase().includes(query)),
    );
  }, [search, users]);

  const saveUser = async (data) => {
    if (!editingUser) return false;
    try {
      await UpdateUserAPI({ userId: editingUser.id, data });
      toast.success("User profile updated.", {
        id: `admin-user-update-${editingUser.id}`,
      });
      await loadUsers();
      return true;
    } catch (error) {
      toast.error(getErrorMessage(error, "Could not update this user."), {
        id: `admin-user-update-${editingUser.id}`,
      });
      return false;
    }
  };

  const removeUser = async () => {
    if (!deletingUser) return false;
    try {
      await RemoveUserAPI(deletingUser.id);
      setUsers((currentUsers) =>
        currentUsers.filter((user) => user.id !== deletingUser.id),
      );
      toast.success("User removed.", {
        id: `admin-user-delete-${deletingUser.id}`,
      });
      return true;
    } catch (error) {
      toast.error(getErrorMessage(error, "Could not remove this user."), {
        id: `admin-user-delete-${deletingUser.id}`,
      });
      return false;
    }
  };

  return (
    <>
      <PageHeading
        description="Review workspace accounts and manage user profiles and access."
        eyebrow="Administration"
        title="Users"
        action={
          <ActionButton
            disabled={isLoading}
            onClick={loadUsers}
            size="tall"
            type="button"
            variant="blue"
          >
            <PikaIcon aria-hidden="true" icon={RefreshIcon} size={16} />
            Refresh
          </ActionButton>
        }
      />

      <section className="overflow-hidden rounded-[22px] border border-slate-200/80 bg-white shadow-[0_8px_28px_rgba(15,23,42,0.03)]">
        <div className="flex flex-col gap-4 border-b border-slate-100 px-5 py-5 sm:flex-row sm:items-center sm:justify-between sm:px-7">
          <div>
            <h3 className="text-sm font-semibold text-slate-900">
              Workspace members
            </h3>
            <p className="mt-1 text-xs text-slate-500">
              {users.length} {users.length === 1 ? "account" : "accounts"}
            </p>
          </div>
          <TextField
            className="sm:!w-72"
            label="Search users"
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Name, email, or role"
            size="small"
            value={search}
          />
        </div>

        <AdminUsersTable
          adminId={adminId}
          error={loadError}
          isLoading={isLoading}
          key={search}
          onEdit={setEditingUser}
          onRemove={setDeletingUser}
          onRetry={loadUsers}
          search={search}
          users={filteredUsers}
        />
      </section>

      <UserEditDialog
        isOwnAccount={editingUser?.id === adminId}
        key={editingUser?.id || "closed"}
        onClose={() => setEditingUser(null)}
        onSave={saveUser}
        user={editingUser}
      />
      <UserRemoveDialog
        onClose={() => setDeletingUser(null)}
        onConfirm={removeUser}
        user={deletingUser}
      />
    </>
  );
});

export default Users;
