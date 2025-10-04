import  { useEffect, useState } from "react";
import UserCard from "./UserCard";
import Fetchapi from "../services/Fetchapi";

const UserList = () => {
  const [users, setUsers] = useState([]);
  const [filteredUsers, setFilteredUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [search, setSearch] = useState("");

//*Modern Method to Fetch Api using Axios
  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const response = await Fetchapi.get("/users");
        setUsers(response.data);
        setFilteredUsers(response.data);
      } catch (err) {
        setError("Failed to fetch users 😢");
      } finally {
        setLoading(false);
      }
    };

    fetchUsers();
  }, []);

  // Filter users when search changes
  useEffect(() => {
    const results = users.filter((user) =>
      user.name.toLowerCase().includes(search.toLowerCase())
    );
    setFilteredUsers(results);
  }, [search, users]);

  if (loading) return <p>⏳ Loading users...</p>;
  if (error) return <p>❌ {error}</p>;

   //* classic method to fetch data from api 
  //fetch data from api
  //     useEffect(() => {

  //     const fetchUsers = async () => {
  //         try {
  //             const response = await fetch('https://jsonplaceholder.typicode.com/users');
  //             if (!response.ok) throw new Error('Failed to fetch users');
  //             const data = await response.json();
  //             setUsers(data);
  //         } catch (err) {
  //             setError(err.message);
  //         } finally {
  //             setLoading(false)
  //         }
  //       }
  //       fetchUsers()
  //   }, [])
  //     if (loading) return <p>Loading User...</p>
  //     if(error)return <p>{error}</p>

  return (
    <>
      <div style={styles.searchBox}>
        <input
          type="text"
          placeholder="🔍 Search user by name"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          style={styles.input}
        />
      </div>
      <div style={styles.container}>
        {filteredUsers.length > 0 ? (
          filteredUsers.map((user) => <UserCard key={user.id} user={user} />)
        ) : (
          <p>No users found</p>
        )}
          </div>
          {/* Fetch the data using fetch method */}
      {/* <div style={styles.container}>
                {users.map((user)=>(
                <UserCard key={user.id} user={user}/>
                ))}
            </div>         */}
    </>
  );
};

const styles = {
  container: {
    display: "flex",
    flexWrap: "wrap",
    justifyContent: "center",
  },
  searchBox: {
    textAlign: "center",
    marginBottom: "20px",
  },
  input: {
    padding: "10px",
    width: "300px",
    borderRadius: "5px",
    border: "1px solid #ccc",
  },
};
export default UserList;
