import React from "react";
import { useForm } from "react-hook-form";

const UserForm = ({ onAddUser }) => {
  const { register, handleSubmit, reset } = useForm();

  const onSubmit = (data) => {
    onAddUser(data);
    reset();
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} style={{ marginTop: 20 }}>
      <div>
        <label>Name:</label>
        <input {...register("name", { required: true })} />
      </div>
      <div>
        <label>Email:</label>
        <input {...register("email", { required: true })} type="email" />
      </div>
      <div>
        <label>Username:</label>
        <input {...register("username", { required: true })} />
      </div>
      <div>
        <label>Phone:</label>
        <input {...register("phone", { required: true })} type="tel" />
      </div>
      <button type="submit">Add User</button>
    </form>
  );
};

export default UserForm;
