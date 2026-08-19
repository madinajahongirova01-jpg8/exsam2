
import React, { useEffect, useState } from "react";
import axios from "axios";
import { url } from "../api";

function Cart() {
  const [users, setUsers] = useState([]);

  const [open, setOpen] = useState(false);
  const [openEdit, setOpenEdit] = useState(false);
  const [openInfo, setOpenInfo] = useState(false);

  const [name, setName] = useState("");
  const [avatar, setAvatar] = useState("");

  const [nameEdit, setNameEdit] = useState("");
  const [avatarEdit, setAvatarEdit] = useState("");
  const [userEdit, setUserEdit] = useState(null);

  const [userInfo, setUserInfo] = useState(null);

  const [search, setSearch] = useState("");

  useEffect(() => {
    getUsers();
  }, []);

  async function getUsers() {
    try {
      const { data } = await axios.get(url);
      setUsers(data);
    } catch (error) {
    }
  }

  async function deleteUser(id) {
    try {
      await axios.delete(`${url}/${id}`);
      getUsers();
    } catch (error) {
    }
  }

  async function addUser() {
    const newUser = {
      fullName: name,
      avatar: avatar,
      status: false,
    };

    try {
      await axios.post(url, newUser);
      getUsers();
      setOpen(false);
      setName("");
      setAvatar("");
    } catch (error) {
    }
  }

  function handleEdit(user) {
    setOpenEdit(true);
    setUserEdit(user);
    setNameEdit(user.fullName);
    setAvatarEdit(user.avatar);
  }

  async function putUser() {
    try {
      await axios.put(`${url}/${userEdit.id}`, {
        ...userEdit,
        fullName: nameEdit,
        avatar: avatarEdit,
      });
      getUsers();
      setOpenEdit(false);
      setUserEdit(null);
      setNameEdit("");
      setAvatarEdit("");
    } catch (error) {
    }
  }

  function handleInfo(user) {
    setUserInfo(user);
    setOpenInfo(true);
  }

  function closeInfo() {
    setOpenInfo(false);
    setUserInfo(null);
  }

  const filteredUsers = users.filter((user) =>
    user.fullName.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="p-[30px] container m-auto">
      <div className="flex items-center gap-4">
        <button onClick={() => setOpen(true)} className="bg-black text-white px-[20px] py-[10px] rounded-xl">Add User</button>
        <input type="text" placeholder="Search user..." value={search} onChange={(e) => setSearch(e.target.value)} className="border border-gray-300 px-4 py-[10px] rounded-xl w-[300px] outline-none" />
      </div>

      {open && (
        <div className="fixed inset-0 bg-black/50 flex justify-center items-center">
          <div className="bg-white w-[350px] rounded-2xl p-6 flex flex-col gap-4">
            <h1 className="text-2xl font-bold">Add User</h1>
            <input className="border p-3 rounded-xl" placeholder="Avatar" value={avatar} onChange={(e) => setAvatar(e.target.value)} />
            <input className="border p-3 rounded-xl" placeholder="Full Name" value={name} onChange={(e) => setName(e.target.value)} />
            <div className="flex gap-3">
              <button onClick={addUser} className="flex-1 bg-black text-white rounded-xl py-2">Add</button>
              <button onClick={() => setOpen(false)} className="flex-1 border rounded-xl py-2">Cancel</button>
            </div>
          </div>
        </div>
      )}

      {openEdit && (
        <div className="fixed inset-0 bg-black/50 flex justify-center items-center">
          <div className="bg-white w-[350px] rounded-2xl p-6 flex flex-col gap-4">
            <h1 className="text-2xl font-bold">Edit User</h1>
            <input className="border p-3 rounded-xl" placeholder="Avatar" value={avatarEdit} onChange={(e) => setAvatarEdit(e.target.value)} />
            <input className="border p-3 rounded-xl" placeholder="Full Name" value={nameEdit} onChange={(e) => setNameEdit(e.target.value)} />
            <div className="flex gap-3">
              <button onClick={putUser} className="flex-1 bg-black text-white rounded-xl py-2">Save</button>
              <button onClick={() => setOpenEdit(false)} className="flex-1 border rounded-xl py-2">Cancel</button>
            </div>
          </div>
        </div>
      )}

      {openInfo && userInfo && (
        <div className="fixed inset-0 bg-black/50 flex justify-center items-center">
          <div className="bg-white w-[350px] rounded-2xl p-6 flex flex-col gap-4">
            <h1 className="text-2xl font-bold">User Info</h1>
            <img src={userInfo.avatar} alt="" className="w-[130px] h-[130px] rounded-xl object-cover self-center"/>
            <p><b>ID:</b> {userInfo.id}</p>
            <p><b>Full Name:</b> {userInfo.fullName}</p>
            <p><b>Status:</b> {userInfo.status ? "Active" : "Inactive"}</p>
            <button onClick={closeInfo} className="flex-1 border rounded-xl py-2">Close</button>
          </div>
        </div>
      )}

      <div className="flex flex-wrap gap-5 mt-10">
        {filteredUsers.map((user) => (
          <div key={user.id} className="w-[250px] bg-gray-100 rounded-3xl p-5 flex flex-col items-center gap-3">
            <img src={user.avatar} alt="" className="w-[130px] h-[130px] rounded-xl object-cover"/>
            <h2 className="text-xl font-bold text-center">{user.fullName}</h2>
            <div className="flex gap-2 mt-3">
              <button onClick={() => handleInfo(user)} className="border px-4 py-2 rounded-xl">Info</button>
              <button onClick={() => handleEdit(user)} className="border px-4 py-2 rounded-xl">Edit</button>
              <button onClick={() => deleteUser(user.id)} className="border border-red-500 text-red-500 px-4 py-2 rounded-xl">Delete</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Cart;