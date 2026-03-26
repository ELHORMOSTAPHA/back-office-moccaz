import { Link, useForm } from '@inertiajs/react';
import authPoster from '@/../assets/images/auth-modern.png';
import logoLight from '@/../assets/images/logo-moccaz/logo2.svg';
import { useState } from 'react';
import { LuEye, LuEyeOff } from 'react-icons/lu';
import video_login from '@/../assets/videos/login_trailer.mp4';
import { FaFacebookF, FaGithub, FaGoogle, FaTwitter } from 'react-icons/fa';
import type { FormEvent } from 'react';

const Login = () => {
    const [showPassword, setShowPassword] = useState(false);
    const { data, setData, post, processing, errors } = useForm({
        login: '',
        password: '',
        remember: false,
    });

    const onSubmit = (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        post('/login');
    };

    return (
        <div className="bg-default-50 min-h-screen">
            <div className="grid min-h-screen w-full lg:grid-cols-[1.7fr_1fr]">
                <section className="bg-default-100 relative order-2 min-h-[40vh] overflow-hidden lg:order-1 lg:min-h-screen">
                    <img
                        src={logoLight}
                        alt="App logo"
                        className="absolute top-8 left-8 z-20 h-7 w-auto"
                    />

                    <video
                        className="h-full w-full object-cover"
                        autoPlay
                        loop
                        muted
                        playsInline
                        preload="metadata"
                        poster={authPoster}
                    >
                        <source src={video_login} type="video/mp4" />
                    </video>

                    <div className="absolute inset-0 bg-gradient-to-r from-black/30 via-black/10 to-transparent" />
                </section>

                <section className="order-1 flex min-h-screen items-center justify-center bg-card p-6 sm:p-10 lg:order-2">
                    <div className="w-full max-w-md">
                        <h1 className="text-default-900 text-4xl font-semibold tracking-tight">
                            Welcome to Back Office
                        </h1>
                        <p className="text-default-500 mt-3 text-base">
                            Please sign in to your account and start the
                            adventure.
                        </p>

                        <form className="mt-10 space-y-6" onSubmit={onSubmit}>
                            <div>
                                <label
                                    htmlFor="login"
                                    className="text-default-800 mb-2 block text-sm font-medium"
                                >
                                    Email or Username
                                </label>
                                <input
                                    id="login"
                                    type="text"
                                    value={data.login}
                                    onChange={(e) =>
                                        setData('login', e.target.value)
                                    }
                                    className="form-input"
                                    placeholder="Enter your email or username"
                                />
                                {errors.login && (
                                    <p className="mt-2 text-sm text-red-600">
                                        {errors.login}
                                    </p>
                                )}
                            </div>

                            <div>
                                <div className="mb-2 flex items-center justify-between">
                                    <label
                                        htmlFor="password"
                                        className="text-default-800 block text-sm font-medium"
                                    >
                                        Password
                                    </label>
                                    <Link
                                        href="#"
                                        className="text-sm font-medium text-primary"
                                    >
                                        Forgot password?
                                    </Link>
                                </div>

                                <div className="relative">
                                    <input
                                        id="password"
                                        type={showPassword ? 'text' : 'password'}
                                        value={data.password}
                                        onChange={(e) =>
                                            setData('password', e.target.value)
                                        }
                                        className="form-input pe-12"
                                        placeholder="Enter your password"
                                    />
                                    <button
                                        type="button"
                                        aria-label="Toggle password visibility"
                                        onClick={() =>
                                            setShowPassword((prev) => !prev)
                                        }
                                        className="text-default-500 hover:text-default-700 absolute inset-y-0 end-3 my-auto"
                                    >
                                        {showPassword ? (
                                            <LuEyeOff className="size-5" />
                                        ) : (
                                            <LuEye className="size-5" />
                                        )}
                                    </button>
                                </div>
                                {errors.password && (
                                    <p className="mt-2 text-sm text-red-600">
                                        {errors.password}
                                    </p>
                                )}
                            </div>

                            <div className="flex items-center justify-between">
                                <label className="text-default-700 flex items-center gap-2 text-sm">
                                    <input
                                        type="checkbox"
                                        checked={data.remember}
                                        onChange={(e) =>
                                            setData('remember', e.target.checked)
                                        }
                                        className="form-checkbox"
                                    />
                                    Remember me
                                </label>
                            </div>

                            <button
                                type="submit"
                                disabled={processing}
                                className="btn w-full bg-primary text-white"
                            >
                                {processing ? 'Signing in...' : 'Sign in'}
                            </button>

                            <p className="text-default-500 text-center text-sm">
                                New on our platform?{' '}
                                <Link
                                    href="#"
                                    className="font-medium text-primary"
                                >
                                    Create an account
                                </Link>
                            </p>

                            <div className="before:border-default-200 relative text-center before:absolute before:top-1/2 before:right-0 before:left-0 before:border-t">
                                <span className="text-default-500 relative bg-card px-3 text-sm">
                                    or continue with
                                </span>
                            </div>

                            <div className="text-default-500 flex items-center justify-center gap-6 pt-1 text-lg">
                                <a href="#" aria-label="Facebook">
                                    <FaFacebookF />
                                </a>
                                <a href="#" aria-label="Twitter">
                                    <FaTwitter />
                                </a>
                                <a href="#" aria-label="Github">
                                    <FaGithub />
                                </a>
                                <a href="#" aria-label="Google">
                                    <FaGoogle />
                                </a>
                            </div>
                        </form>
                    </div>
                </section>
            </div>
        </div>
    );
};

export default Login;
