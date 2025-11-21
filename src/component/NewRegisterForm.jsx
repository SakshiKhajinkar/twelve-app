import { useForm } from "react-hook-form";

const NewRegisterForm = () => {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitted },
    watch,
  } = useForm();
  const password = watch("password");
  const onSubmit = (data) => {
    console.log(data);
  };

  if (isSubmitted) {
    return (
      <div className="bg-gray-200 min-h-screen p-4">
        <div className="text-center text-2xl font-semibold text-green-600">
          Registration Successful!
        </div>
      </div>
    );
  }

  return (
    <div className="bg-gray-200 min-h-screen p-4">
      <h1 className="text-center my-5 text-4xl font-bold">New Register Form</h1>
      <form
        className="shadow-md border rounded-2xl p-6 md:w-1/2 lg:w-1/3 mx-auto"
        onSubmit={handleSubmit(onSubmit)}
      >
        <div className="mb-4">
          <div className="mb-1 font-semibold">First Name</div>
          <input
            {...register("firstName", {
              required: {
                value: true,
                message: "First Name is required.",
              },
              minLength: {
                value: 3,
                message: "First Name must be at least 3 characters long.",
              },
            })}
            type="text"
            className="w-full border rounded-sm p-2"
          />
          {errors.firstName && (
            <p className="text-red-500">{errors.firstName.message}</p>
          )}
        </div>

        <div className="mb-4">
          <div className="mb-1 font-semibold">Last Name</div>
          <input
            {...register("lastName", {
              required: {
                value: true,
                message: "Last Name is required.",
              },
              minLength: {
                value: 3,
                message: "Last Name must be at least 3 characters long.",
              },
            })}
            type="text"
            className="w-full border rounded-sm p-2"
          />
          {errors.lastName && (
            <p className="text-red-500">{errors.lastName.message}</p>
          )}
        </div>

        <div className="mb-4">
          <div className="mb-1 font-semibold">Email</div>
          <input
            {...register("email", {
              required: {
                value: true,
                message: "Email is required.",
              },
              pattern: {
                value: "/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+.[a-zA-Z]{2,}$/",
                message: "Email is not valid.",
              },
            })}
            type="email"
            className="w-full border rounded-sm p-2"
          />
          {errors.email && (
            <p className="text-red-500">{errors.email.message}</p>
          )}
        </div>

        <div className="mb-4">
          <div className="mb-1 font-semibold">Password</div>
          <input
            {...register("password", {
              required: "Password is required.",
              minLength: {
                value: 6,
                message: "Password must be at least 6 characters long.",
              },
            })}
            type="password"
            className="w-full border rounded-sm p-2"
          />
          {errors.password && (
            <p className="text-red-500">{errors.password.message}</p>
          )}
        </div>

        <div className="mb-4">
          <div className="mb-1 font-semibold">Confirm Password</div>
          <input
            {...register("confirmPassword", {
              required: "Confirm Password is required.",
              validate: (value) =>
                value === password || "Passwords do not match.",
            })}
            type="password"
            className="w-full border rounded-sm p-2"
          />
          {errors.confirmPassword && (
            <p className="text-red-500">{errors.confirmPassword.message}</p>
          )}
        </div>
        <div className="mb-4">
          <button
            type="submit"
            className="w-full py-2 rounded-sm font-semibold bg-green-400 text-white"
          >
            Sign Up
          </button>
        </div>
      </form>
    </div>
  );
};

export default NewRegisterForm;
