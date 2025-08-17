import { useEffect, useState } from "react";
import db from "../firebase/firestore";
import { collection, getDocs, doc, updateDoc, deleteDoc, addDoc } from "firebase/firestore";

function AdminDashboard({ adminUser, onLogout }) {
  const [shelters, setShelters] = useState([]);
  const [editId, setEditId] = useState(null);
  const [editForm, setEditForm] = useState({});
  const [newShelter, setNewShelter] = useState({
    name: "",
    status: "",
    address: "",
    capacity: "",
    contact: "",
  });

  // Fetch all shelters from Firestore
  useEffect(() => {
    async function fetchShelters() {
      const querySnapshot = await getDocs(collection(db, "shelters"));
      setShelters(
        querySnapshot.docs.map((doc) => ({
          id: doc.id,
          ...doc.data(),
        }))
      );
    }
    fetchShelters();
  }, [editId]); // reload after edit

  // Start editing a shelter
  const handleEdit = (shelter) => {
    setEditId(shelter.id);
    setEditForm(shelter);
  };

  // Cancel editing
  const handleCancel = () => {
    setEditId(null);
    setEditForm({});
  };

  // Save edited shelter
  const handleSave = async () => {
    await updateDoc(doc(db, "shelters", editId), editForm);
    setEditId(null);
    setEditForm({});
  };

  // Delete a shelter
  const handleDelete = async (id) => {
    await deleteDoc(doc(db, "shelters", id));
    setShelters(shelters.filter((s) => s.id !== id));
  };

  // Add new shelter
  const handleAdd = async (e) => {
    e.preventDefault();
    await addDoc(collection(db, "shelters"), newShelter);
    setNewShelter({ name: "", status: "", address: "", capacity: "", contact: "" });
    // Optionally refetch shelters after add
    window.location.reload();
  };

  // Update form state for inputs
  const handleChange = (e, formSetter) => {
    const { name, value } = e.target;
    formSetter((prev) => ({ ...prev, [name]: value }));
  };

  return (
    <main className="flex flex-col items-center min-h-screen py-10">
      <h1 className="text-4xl font-bold text-blue-700 mb-6">Admin Shelter Dashboard</h1>
      <p className="mb-4">Welcome, {adminUser}!</p>
      <button
        onClick={onLogout}
        className="px-6 py-2 bg-red-600 text-white rounded font-semibold mb-8"
      >
        Logout
      </button>

      {/* Add Shelter Form */}
      <form className="mb-10 p-4 border rounded bg-white shadow" onSubmit={handleAdd}>
        <h2 className="text-xl font-bold mb-4">Add New Shelter</h2>
        <input
          type="text"
          name="name"
          value={newShelter.name}
          placeholder="Name"
          onChange={(e) => handleChange(e, setNewShelter)}
          className="mb-2 p-2 border rounded w-full"
        />
        <input
          type="text"
          name="status"
          value={newShelter.status}
          placeholder="Status"
          onChange={(e) => handleChange(e, setNewShelter)}
          className="mb-2 p-2 border rounded w-full"
        />
        <input
          type="text"
          name="address"
          value={newShelter.address}
          placeholder="Address"
          onChange={(e) => handleChange(e, setNewShelter)}
          className="mb-2 p-2 border rounded w-full"
        />
        <input
          type="number"
          name="capacity"
          value={newShelter.capacity}
          placeholder="Capacity"
          onChange={(e) => handleChange(e, setNewShelter)}
          className="mb-2 p-2 border rounded w-full"
        />
        <input
          type="text"
          name="contact"
          value={newShelter.contact}
          placeholder="Contact"
          onChange={(e) => handleChange(e, setNewShelter)}
          className="mb-2 p-2 border rounded w-full"
        />
        <button className="bg-blue-700 text-white rounded px-4 py-2 mt-2 font-bold" type="submit">
          Add Shelter
        </button>
      </form>

      {/* Shelter List Table */}
      <table className="w-full max-w-2xl mb-10 border rounded bg-white shadow">
        <thead>
          <tr className="bg-gray-100">
            <th>Name</th>
            <th>Status</th>
            <th>Address</th>
            <th>Capacity</th>
            <th>Contact</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {shelters.map((shelter) =>
            editId === shelter.id ? (
              <tr key={shelter.id}>
                <td>
                  <input
                    type="text"
                    name="name"
                    value={editForm.name}
                    onChange={(e) => handleChange(e, setEditForm)}
                    className="p-1 border rounded"
                  />
                </td>
                <td>
                  <input
                    type="text"
                    name="status"
                    value={editForm.status}
                    onChange={(e) => handleChange(e, setEditForm)}
                    className="p-1 border rounded"
                  />
                </td>
                <td>
                  <input
                    type="text"
                    name="address"
                    value={editForm.address}
                    onChange={(e) => handleChange(e, setEditForm)}
                    className="p-1 border rounded"
                  />
                </td>
                <td>
                  <input
                    type="number"
                    name="capacity"
                    value={editForm.capacity}
                    onChange={(e) => handleChange(e, setEditForm)}
                    className="p-1 border rounded"
                  />
                </td>
                <td>
                  <input
                    type="text"
                    name="contact"
                    value={editForm.contact}
                    onChange={(e) => handleChange(e, setEditForm)}
                    className="p-1 border rounded"
                  />
                </td>
                <td>
                  <button onClick={handleSave} className="bg-green-600 text-white px-2 py-1 rounded mr-2">Save</button>
                  <button onClick={handleCancel} className="bg-gray-400 text-white px-2 py-1 rounded">Cancel</button>
                </td>
              </tr>
            ) : (
              <tr key={shelter.id}>
                <td>{shelter.name}</td>
                <td>{shelter.status}</td>
                <td>{shelter.address}</td>
                <td>{shelter.capacity}</td>
                <td>{shelter.contact}</td>
                <td>
                  <button onClick={() => handleEdit(shelter)} className="bg-blue-600 text-white px-2 py-1 rounded mr-2">Edit</button>
                  <button onClick={() => handleDelete(shelter.id)} className="bg-red-600 text-white px-2 py-1 rounded">Delete</button>
                </td>
              </tr>
            )
          )}
        </tbody>
      </table>
    </main>
  );
}

export default AdminDashboard;
