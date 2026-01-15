
import React, { useState, ChangeEvent, useRef } from 'react';

interface FormState {
  fullName: string;
  idNumber: string;
  email: string;
  password: string;
}

interface ErrorState {
  fullName?: string;
  idNumber?: string;
  email?: string;
  password?: string;
}

export const UserRegistration: React.FC = () => {
  const [isLogin, setIsLogin] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  
  const [formData, setFormData] = useState<FormState>({
    fullName: '',
    idNumber: '',
    email: '',
    password: '',
  });

  const [idFile, setIdFile] = useState<File | null>(null);
  const [selfieFile, setSelfieFile] = useState<File | null>(null);
  const [idPreview, setIdPreview] = useState<string | null>(null);
  const [selfiePreview, setSelfiePreview] = useState<string | null>(null);

  const idInputRef = useRef<HTMLInputElement>(null);
  const selfieInputRef = useRef<HTMLInputElement>(null);

  const [errors, setErrors] = useState<ErrorState>({});
  const [showPassword, setShowPassword] = useState(false);

  const validate = (name: string, value: string) => {
    let error = '';

    switch (name) {
      case 'fullName':
        if (!value) {
          error = 'El nombre completo es requerido.';
        } else if (value.length < 3) {
          error = 'El nombre debe tener al menos 3 caracteres.';
        } else if (!/^[a-zA-ZáéíóúÁÉÍÓÚñÑ\s]+$/.test(value)) {
          error = 'El nombre solo puede contener letras y espacios.';
        }
        break;
      case 'idNumber':
        if (!value) {
          error = 'La cédula o RIF es requerida.';
        } else if (!/^\d+$/.test(value)) {
          error = 'Debe contener solo números.';
        } else if (value.length < 6 || value.length > 10) {
          error = 'Debe tener entre 6 y 10 dígitos.';
        }
        break;
      case 'email':
        if (!value) {
          error = 'El correo electrónico es requerido.';
        } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
          error = 'Ingresa un formato de correo válido (ej. usuario@email.com).';
        }
        break;
      case 'password':
        if (!value) {
          error = 'La contraseña es requerida.';
        } else if (value.length < 8) {
          error = 'Debe tener al menos 8 caracteres.';
        } else if (!/[A-Z]/.test(value)) {
          error = 'Debe incluir al menos una letra mayúscula.';
        } else if (!/[a-z]/.test(value)) {
          error = 'Debe incluir al menos una letra minúscula.';
        } else if (!/\d/.test(value)) {
          error = 'Debe incluir al menos un número.';
        }
        break;
      default:
        break;
    }

    setErrors((prev) => ({ ...prev, [name]: error }));
  };

  const handleChange = (e: ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    validate(name, value);
  };

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>, type: 'id' | 'selfie') => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        if (type === 'id') {
          setIdFile(file);
          setIdPreview(reader.result as string);
        } else {
          setSelfieFile(file);
          setSelfiePreview(reader.result as string);
        }
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate API Call
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    setIsSubmitting(false);
    setIsSuccess(true);
  };

  const isFormValid = isLogin 
    ? (formData.email && formData.password && !errors.email && !errors.password)
    : (!Object.values(errors).some(err => err) && 
       formData.fullName && 
       formData.idNumber && 
       formData.email && 
       formData.password &&
       idFile &&
       selfieFile);

  if (isSuccess) {
    return (
      <div className="flex-1 flex flex-col items-center justify-center py-20 px-6 animate-in fade-in zoom-in duration-500">
        <div className="bg-white dark:bg-slate-900 rounded-[3rem] p-12 shadow-2xl border border-slate-100 dark:border-slate-800 text-center max-w-lg w-full">
          <div className="size-24 bg-success/20 text-success rounded-full flex items-center justify-center mx-auto mb-8 shadow-lg shadow-success/10">
            <span className="material-symbols-outlined text-6xl">check_circle</span>
          </div>
          <h2 className="text-3xl font-black text-slate-900 dark:text-white mb-4">
            {isLogin ? '¡Bienvenido de vuelta!' : '¡Registro Exitoso!'}
          </h2>
          <p className="text-slate-500 dark:text-slate-400 font-medium leading-relaxed mb-10">
            {isLogin 
              ? 'Has iniciado sesión correctamente. Ahora puedes continuar explorando el mercado de Autovzla.' 
              : 'Tu solicitud de registro ha sido procesada. Nuestro sistema de IA está validando tus documentos KYC. Te notificaremos pronto.'}
          </p>
          <button 
            onClick={() => window.location.href = '/'}
            className="w-full bg-primary text-white py-5 rounded-2xl font-black text-lg shadow-xl shadow-primary/20 hover:scale-[1.02] transition-all"
          >
            Ir al Inicio
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="flex-1 py-16 px-6 lg:px-20 max-w-[960px] mx-auto w-full">
      <div className="flex flex-col lg:flex-row justify-between items-end gap-6 mb-12">
        <div className="space-y-3">
          <h1 className="text-4xl font-black tracking-tight text-slate-900 dark:text-white leading-tight">
            {isLogin ? 'Iniciar Sesión' : 'Registro de Usuario'}
          </h1>
          <p className="text-slate-500 text-lg max-w-xl font-medium">
            {isLogin 
              ? 'Accede a tu cuenta para gestionar tus publicaciones y compras.' 
              : 'Únete al mercado de autos más confiable de Venezuela con verificación de identidad garantizada.'}
          </p>
        </div>
        <div className="bg-primary/5 text-primary px-4 py-2 rounded-xl flex items-center gap-2 border border-primary/10">
          <span className="material-symbols-outlined text-sm">lock</span>
          <span className="text-[10px] font-black uppercase tracking-wider">Conexión Segura SSL</span>
        </div>
      </div>

      {!isLogin && (
        <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-100 dark:border-slate-800 p-8 mb-10 shadow-sm">
          <div className="flex items-center gap-12">
            <div className="flex items-center gap-4">
              <div className="size-12 rounded-full bg-primary text-white flex items-center justify-center shadow-lg shadow-primary/20">
                <span className="material-symbols-outlined">person</span>
              </div>
              <div>
                <p className="text-xs font-black text-primary uppercase tracking-widest">Paso 1</p>
                <p className="text-sm font-bold text-slate-700 dark:text-slate-200">Información Básica</p>
              </div>
            </div>
            <div className="flex-1 h-[2px] bg-slate-50 dark:bg-slate-800"></div>
            <div className={`flex items-center gap-4 ${idFile && selfieFile ? 'opacity-100' : 'opacity-40'}`}>
              <div className={`size-12 rounded-full flex items-center justify-center ${idFile && selfieFile ? 'bg-primary text-white shadow-lg shadow-primary/20' : 'bg-slate-100 dark:bg-slate-800 text-slate-400'}`}>
                <span className="material-symbols-outlined">verified_user</span>
              </div>
              <div>
                <p className={`text-xs font-black uppercase tracking-widest ${idFile && selfieFile ? 'text-primary' : ''}`}>Paso 2</p>
                <p className="text-sm font-bold">Verificación KYC</p>
              </div>
            </div>
          </div>
        </div>
      )}

      <form className="space-y-10" onSubmit={handleSubmit}>
        <div className="bg-white dark:bg-slate-900 rounded-[2rem] border border-slate-100 dark:border-slate-800 overflow-hidden shadow-sm">
          <div className="border-b border-slate-50 dark:border-slate-800 px-10 py-6 bg-slate-50/50 dark:bg-slate-800/50">
            <h2 className="text-xl font-black">{isLogin ? 'Credenciales de Acceso' : 'Datos Personales'}</h2>
            <p className="text-sm text-slate-400 font-medium">
              {isLogin ? 'Ingresa tus datos para entrar a la plataforma.' : 'Proporciona tus datos legales para tu perfil de vendedor/comprador.'}
            </p>
          </div>
          <div className={`p-10 grid grid-cols-1 ${isLogin ? 'md:grid-cols-1 max-w-md mx-auto' : 'md:grid-cols-2'} gap-x-10 gap-y-8`}>
            
            {!isLogin && (
              <>
                {/* Nombre Completo */}
                <div className="space-y-2">
                  <label className="text-xs font-black uppercase tracking-widest text-slate-400">Nombre Completo</label>
                  <input 
                    name="fullName"
                    value={formData.fullName}
                    onChange={handleChange}
                    className={`w-full rounded-2xl border ${errors.fullName ? 'border-danger' : 'border-slate-100 dark:border-slate-800'} bg-white dark:bg-slate-950 h-14 px-5 font-semibold focus:ring-1 focus:ring-primary outline-none transition-colors`} 
                    placeholder="Ej. Juan Pérez" 
                  />
                  {errors.fullName && <p className="text-danger text-[10px] font-bold uppercase mt-1 px-1">{errors.fullName}</p>}
                </div>

                {/* Cédula de Identidad / RIF */}
                <div className="space-y-2">
                  <label className="text-xs font-black uppercase tracking-widest text-slate-400">Cédula de Identidad / RIF</label>
                  <div className="flex gap-2">
                    <select className="bg-slate-50 dark:bg-slate-800 border-slate-100 dark:border-slate-800 rounded-2xl h-14 px-4 font-bold text-primary focus:ring-1 focus:ring-primary outline-none">
                      <option>V-</option>
                      <option>E-</option>
                      <option>J-</option>
                    </select>
                    <input 
                      name="idNumber"
                      value={formData.idNumber}
                      onChange={handleChange}
                      className={`flex-1 rounded-2xl border ${errors.idNumber ? 'border-danger' : 'border-slate-100 dark:border-slate-800'} bg-white dark:bg-slate-950 h-14 px-5 font-semibold focus:ring-1 focus:ring-primary outline-none transition-colors`} 
                      placeholder="12345678" 
                    />
                  </div>
                  {errors.idNumber && <p className="text-danger text-[10px] font-bold uppercase mt-1 px-1">{errors.idNumber}</p>}
                </div>

                {/* Número de Teléfono */}
                <div className="space-y-2">
                  <label className="text-xs font-black uppercase tracking-widest text-slate-400">Número de Teléfono</label>
                  <div className="flex gap-3">
                    <div className="h-14 flex items-center px-5 bg-slate-50 dark:bg-slate-800 rounded-2xl text-slate-400 font-bold border border-slate-100 dark:border-slate-800">+58</div>
                    <input className="flex-1 rounded-2xl border-slate-100 dark:border-slate-800 bg-white dark:bg-slate-950 h-14 px-5 font-semibold focus:ring-1 focus:ring-primary outline-none" placeholder="412 000 0000" />
                  </div>
                </div>
              </>
            )}

            {/* Correo Electrónico */}
            <div className="space-y-2">
              <label className="text-xs font-black uppercase tracking-widest text-slate-400">Correo Electrónico</label>
              <input 
                name="email"
                value={formData.email}
                onChange={handleChange}
                className={`w-full rounded-2xl border ${errors.email ? 'border-danger' : 'border-slate-100 dark:border-slate-800'} bg-white dark:bg-slate-950 h-14 px-5 font-semibold focus:ring-1 focus:ring-primary outline-none transition-colors`} 
                placeholder="juan.perez@email.com" 
              />
              {errors.email && <p className="text-danger text-[10px] font-bold uppercase mt-1 px-1">{errors.email}</p>}
            </div>

            {/* Contraseña */}
            <div className="space-y-2">
              <label className="text-xs font-black uppercase tracking-widest text-slate-400">Contraseña</label>
              <div className="relative">
                <input 
                  type={showPassword ? 'text' : 'password'}
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  className={`w-full rounded-2xl border ${errors.password ? 'border-danger' : 'border-slate-100 dark:border-slate-800'} bg-white dark:bg-slate-950 h-14 px-5 pr-12 font-semibold focus:ring-1 focus:ring-primary outline-none transition-colors`} 
                  placeholder="••••••••" 
                />
                <button 
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-primary transition-colors focus:outline-none"
                >
                  <span className="material-symbols-outlined text-xl">
                    {showPassword ? 'visibility_off' : 'visibility'}
                  </span>
                </button>
              </div>
              {errors.password && <p className="text-danger text-[10px] font-bold uppercase mt-1 px-1">{errors.password}</p>}
            </div>

            {!isLogin && (
              <>
                <div className="space-y-2">
                  <label className="text-xs font-black uppercase tracking-widest text-slate-400">Estado</label>
                  <select className="w-full rounded-2xl border-slate-100 dark:border-slate-800 bg-white dark:bg-slate-950 h-14 px-5 font-semibold focus:ring-1 focus:ring-primary outline-none">
                    <option>Selecciona un estado</option>
                    <option>Distrito Capital</option>
                    <option>Miranda</option>
                    <option>Carabobo</option>
                  </select>
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-black uppercase tracking-widest text-slate-400">Ciudad</label>
                  <input className="w-full rounded-2xl border-slate-100 dark:border-slate-800 bg-white dark:bg-slate-950 h-14 px-5 font-semibold focus:ring-1 focus:ring-primary outline-none" placeholder="Ej. Caracas" />
                </div>
              </>
            )}
          </div>
        </div>

        {!isLogin && (
          <div className="bg-white dark:bg-slate-900 rounded-[2rem] border border-slate-100 dark:border-slate-800 overflow-hidden shadow-sm">
             <div className="border-b border-slate-50 dark:border-slate-800 px-10 py-6 bg-slate-50/50 dark:bg-slate-800/50 flex items-center justify-between">
              <div>
                <h2 className="text-xl font-black">Verificación de Identidad (KYC)</h2>
                <p className="text-sm text-slate-400 font-medium">Utilizamos IA para validar tu identidad y mantener la comunidad segura.</p>
              </div>
              <div className={`size-14 rounded-full flex items-center justify-center border transition-colors ${idFile && selfieFile ? 'bg-success/10 text-success border-success/20' : 'bg-primary/10 text-primary border-primary/20'}`}>
                <span className="material-symbols-outlined text-3xl">{idFile && selfieFile ? 'verified' : 'shield'}</span>
              </div>
            </div>
            <div className="p-10 space-y-10">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                {/* Upload ID */}
                <div className="space-y-4">
                  <p className="text-sm font-black uppercase tracking-widest text-slate-800 dark:text-slate-200">1. Foto de Cédula o RIF</p>
                  <input 
                    type="file" 
                    ref={idInputRef} 
                    onChange={(e) => handleFileChange(e, 'id')} 
                    className="hidden" 
                    accept="image/*"
                  />
                  <div 
                    onClick={() => idInputRef.current?.click()}
                    className={`border-2 border-dashed rounded-3xl p-6 flex flex-col items-center justify-center gap-4 bg-slate-50 dark:bg-slate-950/50 cursor-pointer transition-all hover:border-primary group relative overflow-hidden h-[240px] ${idFile ? 'border-success' : 'border-slate-200 dark:border-slate-800'}`}
                  >
                    {idPreview ? (
                      <>
                        <img src={idPreview} alt="ID Preview" className="absolute inset-0 w-full h-full object-cover opacity-30" />
                        <span className="material-symbols-outlined text-5xl text-success animate-in zoom-in duration-300">check_circle</span>
                        <div className="text-center relative z-10">
                          <p className="text-sm font-black text-success uppercase">Documento cargado</p>
                          <p className="text-[10px] text-slate-400 uppercase tracking-wider mt-1 truncate max-w-[200px]">{idFile?.name}</p>
                        </div>
                      </>
                    ) : (
                      <>
                        <span className="material-symbols-outlined text-5xl text-slate-300 group-hover:text-primary transition-colors">badge</span>
                        <div className="text-center">
                          <p className="text-sm font-black text-primary uppercase group-hover:underline">Haz clic para subir</p>
                          <p className="text-[10px] text-slate-400 uppercase tracking-wider mt-1">Formatos: JPG, PNG (Max 5MB)</p>
                        </div>
                      </>
                    )}
                  </div>
                </div>

                {/* Upload Selfie */}
                <div className="space-y-4">
                  <p className="text-sm font-black uppercase tracking-widest text-slate-800 dark:text-slate-200">2. Selfie de Seguridad</p>
                  <input 
                    type="file" 
                    ref={selfieInputRef} 
                    onChange={(e) => handleFileChange(e, 'selfie')} 
                    className="hidden" 
                    accept="image/*"
                  />
                  <div 
                    onClick={() => selfieInputRef.current?.click()}
                    className={`border-2 border-dashed rounded-3xl p-6 flex flex-col items-center justify-center gap-4 bg-slate-50 dark:bg-slate-950/50 cursor-pointer transition-all hover:border-primary group relative overflow-hidden h-[240px] ${selfieFile ? 'border-success' : 'border-slate-200 dark:border-slate-800'}`}
                  >
                    {selfiePreview ? (
                      <>
                        <img src={selfiePreview} alt="Selfie Preview" className="absolute inset-0 w-full h-full object-cover opacity-30" />
                        <span className="material-symbols-outlined text-5xl text-success animate-in zoom-in duration-300">check_circle</span>
                        <div className="text-center relative z-10">
                          <p className="text-sm font-black text-success uppercase">Selfie cargada</p>
                          <p className="text-[10px] text-slate-400 uppercase tracking-wider mt-1 truncate max-w-[200px]">{selfieFile?.name}</p>
                        </div>
                      </>
                    ) : (
                      <>
                        <span className="material-symbols-outlined text-5xl text-slate-300 group-hover:text-primary transition-colors">face</span>
                        <div className="text-center">
                          <p className="text-sm font-black text-primary uppercase group-hover:underline">Haz clic para subir</p>
                          <p className="text-[10px] text-slate-400 uppercase tracking-wider mt-1">Asegúrate de tener buena iluminación</p>
                        </div>
                      </>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        <div className="space-y-6">
          <label className="flex items-start gap-4 cursor-pointer group px-4">
            <input type="checkbox" required className="mt-1 rounded border-slate-300 text-primary focus:ring-primary/50" />
            <span className="text-sm text-slate-500 font-medium">
              Acepto los <button type="button" className="text-primary font-bold hover:underline">Términos y Condiciones</button> y la <button type="button" className="text-primary font-bold hover:underline">Política de Privacidad</button> de Autovzla.
            </span>
          </label>
          
          <button 
            type="submit"
            disabled={!isFormValid || isSubmitting}
            className="w-full bg-slate-800 text-white h-20 rounded-3xl font-black text-xl shadow-2xl hover:scale-[1.01] active:scale-[0.99] transition-all uppercase tracking-widest disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-4"
          >
            {isSubmitting ? (
              <>
                <div className="size-6 border-4 border-white/30 border-t-white rounded-full animate-spin"></div>
                Procesando...
              </>
            ) : (
              isLogin ? 'Iniciar Sesión' : 'Completar Registro y Verificar'
            )}
          </button>
          
          <p className="text-center text-sm font-semibold text-slate-400">
            {isLogin ? '¿Aún no tienes cuenta?' : '¿Ya tienes una cuenta?'} 
            <button 
              type="button" 
              onClick={() => setIsLogin(!isLogin)}
              className="text-primary font-black hover:underline ml-1"
            >
              {isLogin ? 'Regístrate aquí' : 'Inicia sesión aquí'}
            </button>
          </p>
        </div>
      </form>
    </div>
  );
};
