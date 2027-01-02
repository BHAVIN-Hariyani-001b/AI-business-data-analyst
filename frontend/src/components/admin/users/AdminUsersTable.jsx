import { useState } from "react";
import {
  Avatar,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TablePagination,
  TableRow,
} from "@mui/material";
import { DeleteDustbin01Icon } from "@pikaicons/core-free";
import { PikaIcon } from "@pikaicons/react";
import { FiEdit } from "react-icons/fi";
import ActionButton from "../../common/ActionButton.jsx";
import TableSkeleton from "../../common/TableSkeleton.jsx";
import { formatDate, getUsername, PAGE_SIZE } from "./userUtils.js";

const AdminUsersTable = ({
  adminId,
  error,
  isLoading,
  onEdit,
  onRemove,
  onRetry,
  search,
  users,
}) => {
  const [page, setPage] = useState(0);
  const visiblePage = Math.min(
    page,
    Math.max(0, Math.ceil(users.length / PAGE_SIZE) - 1),
  );
  const visibleUsers = users.slice(
    visiblePage * PAGE_SIZE,
    visiblePage * PAGE_SIZE + PAGE_SIZE,
  );

  if (error) {
    return (
      <div className="px-5 py-12 text-center sm:px-7">
        <p className="text-sm font-medium text-slate-700">
          Users could not be loaded
        </p>
        <ActionButton
          className="mt-3"
          onClick={onRetry}
          type="button"
        >
          Try again
        </ActionButton>
      </div>
    );
  }
  if (isLoading) {
    return (
      <div className="overflow-x-auto">
        <TableSkeleton columns={5} rows={5} />
      </div>
    );
  }
  if (!users.length) {
    return (
      <div className="px-5 py-12 text-center sm:px-7">
        <p className="text-sm font-medium text-slate-700">
          {search ? "No users match your search" : "No users found"}
        </p>
        {search && (
          <p className="mt-1 text-xs text-slate-500">
            Try another name, email, or role.
          </p>
        )}
      </div>
    );
  }

  return (
    <>
      <TableContainer className="max-h-[560px]">
        <Table aria-label="Workspace users" stickyHeader>
          <TableHead>
            <TableRow>
              {["User", "Email", "Role", "Joined", "Actions"].map((label) => (
                <TableCell
                  className="!bg-slate-50 !text-xs !font-semibold !text-slate-500"
                  key={label}
                >
                  {label}
                </TableCell>
              ))}
            </TableRow>
          </TableHead>
          <TableBody>
            {visibleUsers.map((user) => {
              const username = getUsername(user);
              const isOwnAccount = user.id === adminId;
              return (
                <TableRow hover key={user.id}>
                  <TableCell className="!min-w-52">
                    <div className="flex items-center gap-3">
                      <Avatar
                        alt={username}
                        src={user.image_url || undefined}
                        sx={{ height: 36, width: 36 }}
                      >
                        {(username || user.email || "U")
                          .slice(0, 1)
                          .toUpperCase()}
                      </Avatar>
                      <div>
                        <p className="text-sm font-medium text-slate-800">
                          {username || "Unnamed user"}
                        </p>
                        {isOwnAccount && (
                          <span className="text-xs text-indigo-600">You</span>
                        )}
                      </div>
                    </div>
                  </TableCell>
                  <TableCell className="!min-w-52 !text-slate-600">
                    {user.email || "—"}
                  </TableCell>
                  <TableCell>
                    <span
                      className={`inline-flex rounded-full px-2.5 py-1 text-xs font-medium ${
                        user.role === "admin"
                          ? "bg-indigo-50 text-indigo-700"
                          : "bg-slate-100 text-slate-600"
                      }`}
                    >
                      {user.role || "user"}
                    </span>
                  </TableCell>
                  <TableCell className="!whitespace-nowrap !text-slate-600">
                    {formatDate(user.created_at)}
                  </TableCell>
                  <TableCell className="!whitespace-nowrap">
                    <div className="flex gap-2">
                      <ActionButton
                        aria-label={`Edit ${username || user.email}`}
                        onClick={() => onEdit(user)}
                        size="compact"
                        type="button"
                        variant="blue"
                      >
                        <FiEdit aria-hidden="true" size={15} />
                        Edit
                      </ActionButton>
                      <ActionButton
                        aria-label={`Remove ${username || user.email}`}
                        disabled={isOwnAccount}
                        onClick={() => onRemove(user)}
                        size="compact"
                        type="button"
                        variant="rose"
                      >
                        <PikaIcon
                          aria-hidden="true"
                          icon={DeleteDustbin01Icon}
                          size={15}
                        />
                        Remove
                      </ActionButton>
                    </div>
                  </TableCell>
                </TableRow>
              );
            })}
          </TableBody>
        </Table>
      </TableContainer>
      <TablePagination
        component="div"
        count={users.length}
        onPageChange={(_, nextPage) => setPage(nextPage)}
        onRowsPerPageChange={() => {}}
        page={visiblePage}
        rowsPerPage={PAGE_SIZE}
        rowsPerPageOptions={[PAGE_SIZE]}
      />
    </>
  );
};

export default AdminUsersTable;
