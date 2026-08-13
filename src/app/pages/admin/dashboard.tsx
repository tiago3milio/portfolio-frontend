import { useUser } from "../../../hooks/useUser";

export default function Dashboard() {
    const {data: user, isLoading} = useUser();

  return (
    <div className="flex flex-col gap-4">
      <h1 className="text-2xl font-bold">{user?.name || "Dashboard"}</h1>
      <p>Welcome to the admin dashboard!</p>
    </div>
  );
}