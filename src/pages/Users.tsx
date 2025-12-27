import { useState, useEffect } from "react";

interface UserData {
  id: number;
  name: string;
  username: string;
  email: string;
  address: {
    city: string;
  };
}

export function Users() {
  const [users, setUsers] = useState<UserData[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const response = await fetch(
          "https://jsonplaceholder.typicode.com/users"
        );
        if (!response.ok) {
          setError("Failed to fetch users");
          return;
        }
        const data = await response.json();
        setUsers(data);
      } catch (err) {
        setError("An error occurred");
      } finally {
        setLoading(false);
      }
    };

    fetchUsers();
  }, []);

  if (loading) {
    return (
      <div className="flex-1 bg-gray-50 p-8">
        <div className="container mx-auto text-center">
          <p className="text-xl text-gray-600">loading</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex-1 bg-gray-50 p-8">
        <div className="container mx-auto text-center">
          <p className="text-xl text-red-700">Error: {error}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex-1 bg-gray-50">
      <div className="container mx-auto px-6 py-10">
        <h1 className="text-4xl font-bold text-gray-800 mb-8 text-center">
          Users List
        </h1>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {users.map((user) => (
            <div
              key={user.id}
              className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow"
            >
              <div className="mb-4">
                <h2 className="text-xl font-bold text-gray-800 mb-1">
                  {user.name}
                </h2>
                <p className="text-sm text-gray-500">@{user.username}</p>
              </div>

              <div className="space-y-2 text-sm text-gray-700">
                <div>
                  <span className="font-semibold text-blue-400">Email:</span>
                  <p className="break-all">{user.email}</p>
                </div>

                <div>
                  <span className="font-semibold text-orange-600">City:</span>
                  <p>{user.address.city}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
