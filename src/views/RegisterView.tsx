import { Link, useLocation, useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { isAxiosError } from "axios";
import api from "../config/axios";
import type { RegisterForm } from  "../types";
import { toast } from "sonner";

import ErrorMessage from "../components/ErrorMessage";

export default function RegisterView() {
  const location = useLocation();
  const navigate = useNavigate();

  const initialValues = {
    name: '',
    email: '',
    handle: location?.state?.handle || '',
    password: '',
    password_confirmation: ''
  }

  const { register, watch, reset, handleSubmit, formState: {errors} } = useForm<RegisterForm>({defaultValues: initialValues});

  const password = watch('password');

  const habndleRegister = async (formData: RegisterForm) => {
    try {
      const { data } = await api.post(`/auth/register`, formData);
      toast.success(data);
      reset();
      navigate('/auth/login');
    } catch (error) {
      if(isAxiosError(error) && error.response) {
        toast.error(error.response.data.error);
      }
    }
  }

  return (
    <>
      <h1 className="text-4xl text-white font-bold">Crear Cuenta</h1>

      <form
        onSubmit={handleSubmit(habndleRegister)}
        className="bg-white px-5 py-20 rounded-lg space-y-10 mt-10"
      >
        <div className="grid grid-cols-1 space-y-3">
          <label htmlFor="name" className="text-2xl text-slate-500">Nombre</label>
          <input
            id="name"
            type="text"
            placeholder="Tu Nombre"
            className="bg-slate-100 border-none p-3 rounded-lg placeholder-slate-400"
            {...register('name', {
                required: "Tu nombre es obligatorio."
              }
            )}
          />

          {errors.name && <ErrorMessage>{errors.name.message}</ErrorMessage>}
        </div>

        <div className="grid grid-cols-1 space-y-3">
          <label htmlFor="email" className="text-2xl text-slate-500">Correo</label>
          <input
            id="email"
            type="email"
            placeholder="Correo de Registro"
            className="bg-slate-100 border-none p-3 rounded-lg placeholder-slate-400"
            {...register('email', {
                required: "Tu correo es obligatorio.",
                pattern: {
                  value: /\S+@\S+\.\S+/,
                  message: "Correo no válido.",
                },
              }
            )}
          />

          {errors.email && <ErrorMessage>{errors.email.message}</ErrorMessage>}
        </div>

        <div className="grid grid-cols-1 space-y-3">
          <label htmlFor="handle" className="text-2xl text-slate-500">Handle</label>
          <input
            id="handle"
            type="text"
            placeholder="Nombre de usuario: sin espacios"
            className="bg-slate-100 border-none p-3 rounded-lg placeholder-slate-400"
            {...register('handle', {
                required: "Tu handle es obligatorio."
              }
            )}
          />

          {errors.handle && <ErrorMessage>{errors.handle.message}</ErrorMessage>}
        </div>

        <div className="grid grid-cols-1 space-y-3">
          <label htmlFor="password" className="text-2xl text-slate-500">Contraseña</label>
          <input
            id="password"
            type="password"
            placeholder="Contraseña de Registro"
            className="bg-slate-100 border-none p-3 rounded-lg placeholder-slate-400"
            {...register('password', {
                required: "Tu contraseña es obligatoria.",
                minLength: {
                  value: 8,
                  message: "La contraseña debe tene al menos 8 caracteres."
                }
              }
            )}
          />
          {errors.password && <ErrorMessage>{errors.password.message}</ErrorMessage>}
        </div>

        <div className="grid grid-cols-1 space-y-3">
          <label htmlFor="password_confirmation" className="text-2xl text-slate-500">Repetir Contraseña</label>
          <input
            id="password_confirmation"
            type="password"
            placeholder="Repetir Contraseña"
            className="bg-slate-100 border-none p-3 rounded-lg placeholder-slate-400"
            {...register('password_confirmation', {
                required: "La contraseña debe tene al menos 8 caracteres.",
                validate: (value) => value === password || 'Las contraseñas no son iguales.'
              }
            )}
          />
          {errors.password_confirmation && <ErrorMessage>{errors.password_confirmation.message}</ErrorMessage>}
        </div>

        <input
          type="submit"
          className="bg-cyan-400 p-3 text-lg w-full uppercase text-slate-600 rounded-lg font-bold cursor-pointer"
          value='Crear Cuenta'
        />
      </form>

      <nav className="mt-10">
        <Link
          to="/auth/login"
          className="text-center text-white text-lg block"
        >
          ¿Ya tienes una cuenta? Inicia Sesión
        </Link>
      </nav>
    </>
  )
}
