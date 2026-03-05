import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Mail, Lock, ArrowRight, Github } from 'lucide-react';
import Button from '../../components/common/Button';
import Input from '../../components/common/Input';
import Card from '../../components/common/Card';
import { authAPI } from '../../services/api';

const Login = () => {
    const navigate = useNavigate();
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState('');

    const [isSuccess, setIsSuccess] = useState(false);

    const handleLogin = async (e) => {
        e.preventDefault();
        setError('');
        setIsLoading(true);

        try {
            const { data } = await authAPI.login(email, password);
            if (data.success) {
                setIsSuccess(true);
                localStorage.setItem('userInfo', JSON.stringify(data.data || data.user));

                setTimeout(() => {
                    const role = data.data?.role || data.user?.role || 'Consumer';
                    navigate(role === 'Farmer' ? '/farmer' : '/consumer');
                }, 1500);
            } else {
                setError(data.message || 'Login failed. Please check your credentials.');
            }
        } catch (err) {
            console.error('Login error:', err);
            setError('Connection refused. Is the backend running at ' + import.meta.env.VITE_API_URL + '?');

            // Revert to demo mode for UI persistence if and only if you want to keep the "Instant Load" feel
            // But the user specifically asked to CONNECT TO DATABASE now.
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-neutral-50 flex items-center justify-center p-4">
            <Card className="max-w-md w-full p-8 shadow-2xl">
                <div className="text-center mb-8">
                    <h2 className="text-3xl font-bold text-neutral-900">Welcome Back</h2>
                    <p className="text-neutral-500 mt-2">Sign in to your Farm2Food account</p>
                </div>

                {error && <div className="mb-4 p-3 bg-red-100 text-red-700 rounded text-sm">{error}</div>}
                {isSuccess && <div className="mb-6 p-4 bg-green-100 text-green-700 rounded-xl text-center font-bold animate-bounce border border-green-200">Login Successful! Redirecting...</div>}

                <form className="space-y-6" onSubmit={handleLogin}>
                    <Input
                        label="Email Address"
                        type="email"
                        placeholder="name@example.com"
                        icon={Mail}
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                    />
                    <Input
                        label="Password"
                        type="password"
                        placeholder="••••••••"
                        icon={Lock}
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                    />

                    <div className="flex items-center justify-between text-sm">
                        <label className="flex items-center gap-2 cursor-pointer">
                            <input type="checkbox" className="rounded border-neutral-300 text-primary-600 focus:ring-primary-500" />
                            <span className="text-neutral-600">Remember me</span>
                        </label>
                        <a href="#" className="text-primary-600 font-semibold hover:underline">Forgot password?</a>
                    </div>

                    <Button className="w-full py-3" size="lg" disabled={isLoading}>
                        {isLoading ? 'Signing In...' : 'Sign In'}
                        {!isLoading && <ArrowRight className="ml-2 w-5 h-5" />}
                    </Button>

                    <div className="relative my-8">
                        <div className="absolute inset-0 flex items-center">
                            <div className="w-full border-t border-neutral-100"></div>
                        </div>
                        <div className="relative flex justify-center text-sm">
                            <span className="px-4 bg-white text-neutral-400">Or continue with</span>
                        </div>
                    </div>

                    <Button variant="secondary" className="w-full py-3" size="lg">
                        <Github className="mr-2 w-5 h-5" />
                        Sign in with Google
                    </Button>

                    <p className="text-center text-neutral-500 text-sm mt-8">
                        Don't have an account?{' '}
                        <a href="#" className="text-primary-600 font-bold hover:underline">Create account</a>
                    </p>
                </form>
            </Card>
        </div>
    );
};

export default Login;
