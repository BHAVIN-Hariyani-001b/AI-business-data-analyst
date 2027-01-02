import { useEffect, useId, useRef, useState } from "react";
import { ChevronDownIcon } from "@pikaicons/core-free";
import { PikaIcon } from "@pikaicons/react";
import ActionButton from "../../common/ActionButton.jsx";
import { getUsername } from "./userUtils.js";

const UserEditDialog = ({ isOwnAccount, onClose, onSave, user }) => {
  const [form, setForm] = useState(() => ({
    username: user ? getUsername(user) : "",
    email: user?.email || "",
    role: user?.role || "user",
  }));
  const [isSaving, setIsSaving] = useState(false);
  const [isRoleOpen, setIsRoleOpen] = useState(false);
  const [activeRole, setActiveRole] = useState(form.role);
  const dialogRef = useRef(null);
  const roleSelectRef = useRef(null);
  const roleSelectId = useId();
  const roleOptions = [
    { value: "user", label: "User" },
    { value: "admin", label: "Admin" },
  ];

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (user && !dialog.open) dialog.showModal();
    if (!user && dialog.open) dialog.close();
  }, [user]);

  useEffect(() => {
    if (!isRoleOpen) return undefined;
    const closeOnOutsideClick = (event) => {
      if (!roleSelectRef.current?.contains(event.target)) setIsRoleOpen(false);
    };
    document.addEventListener("mousedown", closeOnOutsideClick);
    return () => document.removeEventListener("mousedown", closeOnOutsideClick);
  }, [isRoleOpen]);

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
    <dialog
      aria-labelledby="user-edit-title"
      className="fixed left-1/2 top-1/2 m-0 max-h-[calc(100%-2rem)] w-[calc(100%-2rem)] max-w-lg -translate-x-1/2 -translate-y-1/2 overflow-y-auto rounded-lg border border-slate-200 bg-white p-0 text-slate-950 shadow-xl backdrop:bg-slate-950/40"
      onCancel={(event) => {
        event.preventDefault();
        if (!isSaving) onClose();
      }}
      onClick={(event) => {
        if (event.target === dialogRef.current && !isSaving) onClose();
      }}
      ref={dialogRef}
    >
      <form onSubmit={submit}>
        <div className="border-b border-slate-100 px-6 py-5">
          <h2
            className="text-lg font-semibold tracking-tight"
            id="user-edit-title"
          >
            Update user profile
          </h2>
          <p className="mt-1 text-sm text-slate-500">
            Edit the account details and access role.
          </p>
        </div>
        <div className="grid gap-4 px-6 py-5">
          <label className="grid gap-2 text-sm font-medium text-slate-700">
            Full name
            <input
              autoFocus
              className="h-10 w-full rounded-md border border-slate-200 bg-white px-3 text-sm text-slate-900 shadow-sm outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 disabled:opacity-50"
              onChange={(event) =>
                setForm((current) => ({
                  ...current,
                  username: event.target.value,
                }))
              }
              required
              value={form.username}
            />
          </label>
          <label className="grid gap-2 text-sm font-medium text-slate-700">
            Email address
            <input
              className="h-10 w-full rounded-md border border-slate-200 bg-white px-3 text-sm text-slate-900 shadow-sm outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 disabled:opacity-50"
              onChange={(event) =>
                setForm((current) => ({ ...current, email: event.target.value }))
              }
              required
              type="email"
              value={form.email}
            />
          </label>
          <div className="grid gap-2 text-sm font-medium text-slate-700">
            <span>Role</span>
            <div className="relative" ref={roleSelectRef}>
              <button
                aria-activedescendant={
                  isRoleOpen ? `${roleSelectId}-${activeRole}` : undefined
                }
                aria-controls={`${roleSelectId}-options`}
                aria-expanded={isRoleOpen}
                aria-haspopup="listbox"
                className="flex h-10 w-full items-center justify-between rounded-md border border-slate-200 bg-white px-3 text-left text-sm font-normal text-slate-900 shadow-sm outline-none transition hover:bg-slate-50 focus-visible:border-indigo-500 focus-visible:ring-2 focus-visible:ring-indigo-500/20 disabled:cursor-not-allowed disabled:bg-slate-50 disabled:text-slate-500"
                disabled={isOwnAccount}
                onClick={() => {
                  setActiveRole(form.role);
                  setIsRoleOpen((open) => !open);
                }}
                onKeyDown={(event) => {
                  if (event.key === "Escape") {
                    setIsRoleOpen(false);
                    return;
                  }
                  if (event.key === "ArrowDown" || event.key === "ArrowUp") {
                    event.preventDefault();
                    const selectedIndex = roleOptions.findIndex(
                      (option) => option.value === (isRoleOpen ? activeRole : form.role),
                    );
                    const direction = event.key === "ArrowDown" ? 1 : -1;
                    const nextIndex =
                      (selectedIndex + direction + roleOptions.length) %
                      roleOptions.length;
                    setActiveRole(roleOptions[nextIndex].value);
                    setIsRoleOpen(true);
                  } else if (
                    isRoleOpen &&
                    (event.key === "Enter" || event.key === " ")
                  ) {
                    event.preventDefault();
                    setForm((current) => ({ ...current, role: activeRole }));
                    setIsRoleOpen(false);
                  } else if (
                    !isRoleOpen &&
                    (event.key === "Enter" || event.key === " ")
                  ) {
                    event.preventDefault();
                    setActiveRole(form.role);
                    setIsRoleOpen(true);
                  }
                }}
                type="button"
              >
                {roleOptions.find((option) => option.value === form.role)?.label}
                <PikaIcon
                  aria-hidden="true"
                  className={`text-slate-500 transition-transform ${
                    isRoleOpen ? "rotate-180" : ""
                  }`}
                  icon={ChevronDownIcon}
                  size={16}
                />
              </button>
              {isRoleOpen && (
                <div
                  className="absolute left-0 top-full z-20 mt-1 w-full rounded-md border border-slate-200 bg-white p-1 text-slate-900 shadow-md"
                  id={`${roleSelectId}-options`}
                  role="listbox"
                >
                  {roleOptions.map((option) => (
                    <button
                      aria-selected={form.role === option.value}
                      className={`flex w-full items-center rounded-sm px-2 py-2 text-left text-sm outline-none ${
                        activeRole === option.value
                          ? "bg-slate-100 text-slate-900"
                          : "text-slate-700"
                      }`}
                      id={`${roleSelectId}-${option.value}`}
                      key={option.value}
                      onClick={() => {
                        setForm((current) => ({
                          ...current,
                          role: option.value,
                        }));
                        setIsRoleOpen(false);
                      }}
                      onMouseEnter={() => setActiveRole(option.value)}
                      role="option"
                      tabIndex={-1}
                      type="button"
                    >
                      {option.label}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>
          {isOwnAccount && (
            <p className="text-xs leading-5 text-slate-500">
              Your own role cannot be changed.
            </p>
          )}
        </div>
        <div className="flex justify-end gap-2 border-t border-slate-100 px-6 py-4">
          <ActionButton
            disabled={isSaving}
            onClick={onClose}
            type="button"
          >
            Cancel
          </ActionButton>
          <ActionButton
            disabled={isSaving}
            type="submit"
            variant="primary"
          >
            {isSaving && (
              <span
                aria-label="Saving"
                className="size-4 animate-spin rounded-full border-2 border-white/40 border-t-white"
                role="status"
              />
            )}
            {isSaving ? "Saving..." : "Save changes"}
          </ActionButton>
        </div>
      </form>
    </dialog>
  );
};

export default UserEditDialog;
