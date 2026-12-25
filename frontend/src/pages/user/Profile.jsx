import { memo } from "react";
import { useUser } from "@clerk/react";
import PageHeading from "../../components/dashboard/PageHeading.jsx";

const Profile = memo(function Profile() {
  const { user } = useUser();
  const initials = [user?.firstName?.[0], user?.lastName?.[0]]
    .filter(Boolean)
    .join("")
    .toUpperCase();

  return (
    <>
      <PageHeading
        description="Manage the account details associated with your workspace."
        eyebrow="Account"
        title="Your profile"
      />
      <section className="max-w-2xl rounded-[22px] border border-slate-200/80 bg-white p-5 sm:p-7">
        <div className="flex items-center gap-4 border-b border-slate-100 pb-6">
          {user?.imageUrl ? (
            <img
              alt=""
              className="size-14 rounded-2xl object-cover"
              src={user.imageUrl}
            />
          ) : (
            <span className="grid size-14 place-items-center rounded-2xl bg-indigo-100 font-display text-lg font-bold text-indigo-700">
              {initials || "U"}
            </span>
          )}
          <div>
            <h3 className="text-sm font-semibold text-slate-900">
              {user?.fullName || "Workspace member"}
            </h3>
            <p className="mt-1 text-xs text-slate-500">
              {user?.primaryEmailAddress?.emailAddress || "Email not available"}
            </p>
          </div>
        </div>
        <dl className="grid gap-5 pt-6 sm:grid-cols-2">
          <div>
            <dt className="text-[10px] font-bold uppercase tracking-widest text-slate-400">
              First name
            </dt>
            <dd className="mt-1.5 text-sm font-medium text-slate-800">
              {user?.firstName || "—"}
            </dd>
          </div>
          <div>
            <dt className="text-[10px] font-bold uppercase tracking-widest text-slate-400">
              Last name
            </dt>
            <dd className="mt-1.5 text-sm font-medium text-slate-800">
              {user?.lastName || "—"}
            </dd>
          </div>
          <div className="sm:col-span-2">
            <dt className="text-[10px] font-bold uppercase tracking-widest text-slate-400">
              Email address
            </dt>
            <dd className="mt-1.5 text-sm font-medium text-slate-800">
              {user?.primaryEmailAddress?.emailAddress || "—"}
            </dd>
          </div>
        </dl>
        <p className="mt-6 rounded-xl bg-slate-50 px-4 py-3 text-xs leading-5 text-slate-500">
          Profile and security settings are managed by your account provider.
          Use the account menu in the top navigation to update them.
        </p>
      </section>
    </>
  );
});

export default Profile;
