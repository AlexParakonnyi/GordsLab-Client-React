import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Alert, AlertDescription } from './ui/alert';
import { Lock, Mail, Eye, Camera } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { cn } from '../lib/utils';

const AnimatedLogin = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [loginStage, setLoginStage] = useState('door'); // 'door', 'modal', 'keyhole', 'basement', 'device'
  const [showModal, setShowModal] = useState(false);
  const { login } = useAuth();

  const handleDoorClick = () => {
    setShowModal(true);
    setLoginStage('modal');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    const result = await login(email, password);
    
    if (result.success) {
      setLoginStage('keyhole');
      setTimeout(() => setLoginStage('basement'), 2000);
      setTimeout(() => setLoginStage('device'), 4000);
    } else {
      setError(result.error);
    }
    
    setLoading(false);
  };

  const handleDeviceClick = () => {
    // Navigate to dashboard - this will be handled by parent component
  };

  if (loginStage === 'device') {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center relative overflow-hidden">
        {/* Basement background */}
        <div 
          className="absolute inset-0 bg-cover bg-center opacity-70"
          style={{
            backgroundImage: 'url(https://images.unsplash.com/photo-1672711160427-6897211bd3aa?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDk1ODF8MHwxfHNlYXJjaHwzfHxiYXNlbWVudCUyMHBsYW50c3xlbnwwfHx8fDE3NTc3OTg5MzV8MA&ixlib=rb-4.1.0&q=85)',
          }}
        />
        
        {/* Device container */}
        <div 
          className="relative z-10 cursor-pointer transform transition-all duration-1000 hover:scale-105"
          onClick={handleDeviceClick}
        >
          <div className="relative w-48 h-64 mx-auto">
            {/* Glass jar effect */}
            <div className="absolute inset-0 bg-gradient-to-b from-white/20 to-white/5 rounded-full border-4 border-white/30 backdrop-blur-sm">
              {/* White liquid */}
              <div className="absolute bottom-0 left-0 right-0 h-3/4 bg-gradient-to-t from-white/80 to-white/40 rounded-b-full" />
              
              {/* Red cap */}
              <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 w-20 h-8 bg-gradient-to-b from-red-500 to-red-700 rounded-t-lg border-2 border-red-800" />
              
              {/* Wires */}
              <div className="absolute -top-2 left-1/2 transform -translate-x-1/2">
                <div className="w-1 h-8 bg-yellow-400 rounded-full animate-pulse" />
                <div className="w-1 h-8 bg-blue-400 rounded-full ml-2 animate-pulse delay-500" />
                <div className="w-1 h-8 bg-green-400 rounded-full ml-2 animate-pulse delay-1000" />
              </div>
              
              {/* Bubbles animation */}
              <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2">
                <div className="w-2 h-2 bg-white/50 rounded-full animate-bounce" />
                <div className="w-1 h-1 bg-white/40 rounded-full ml-3 animate-bounce delay-200" />
                <div className="w-1.5 h-1.5 bg-white/60 rounded-full ml-1 animate-bounce delay-500" />
              </div>
            </div>
            
            {/* Device glow */}
            <div className="absolute -inset-4 bg-green-500/20 rounded-full blur-xl animate-pulse" />
          </div>
          
          <div className="text-center mt-8">
            <h2 className="text-2xl font-bold text-white mb-2">GreenHouse Monitor</h2>
            <p className="text-green-400 animate-pulse">Click to enter control panel</p>
          </div>
        </div>
      </div>
    );
  }

  if (loginStage === 'basement') {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center relative overflow-hidden">
        <div 
          className="absolute inset-0 bg-cover bg-center transition-all duration-3000 opacity-100"
          style={{
            backgroundImage: 'url(https://images.unsplash.com/photo-1672711160427-6897211bd3aa?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDk1ODF8MHwxfHNlYXJjaHwzfHxiYXNlbWVudCUyMHBsYW50c3xlbnwwfHx8fDE3NTc3OTg5MzV8MA&ixlib=rb-4.1.0&q=85)',
          }}
        />
        <div className="absolute inset-0 bg-black/40" />
        
        <div className="relative z-10 text-center text-white">
          <Camera className="h-16 w-16 mx-auto mb-4 animate-spin" />
          <h2 className="text-3xl font-bold mb-2">Entering Greenhouse Control Room</h2>
          <p className="text-lg opacity-75">Scanning environment...</p>
        </div>
      </div>
    );
  }

  if (loginStage === 'keyhole') {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center relative overflow-hidden">
        <div 
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: 'url(https://images.unsplash.com/photo-1696582951909-d1e747f90c2f?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDk1ODB8MHwxfHNlYXJjaHwyfHx2aW50YWdlJTIwd29vZGVuJTIwZG9vciUyMGtleWhvbGV8ZW58MHx8fHwxNzU3Nzk4OTEzfDA&ixlib=rb-4.1.0&q=85)',
          }}
        />
        
        {/* Keyhole zoom effect */}
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="w-16 h-20 bg-black rounded-t-full animate-ping" />
        </div>
        
        <div className="relative z-10 text-center text-white">
          <Eye className="h-12 w-12 mx-auto mb-4 animate-pulse" />
          <p className="text-xl">Accessing through keyhole...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-black flex items-center justify-center relative overflow-hidden">
      {/* Vintage door background */}
      <div 
        className="absolute inset-0 bg-cover bg-center cursor-pointer transition-all duration-700 hover:scale-105"
        style={{
          backgroundImage: 'url(https://images.unsplash.com/photo-1696582951909-d1e747f90c2f?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDk1ODB8MHwxfHNlYXJjaHwyfHx2aW50YWdlJTIwd29vZGVuJTIwZG9vciUyMGtleWhvbGV8ZW58MHx8fHwxNzU3Nzk4OTEzfDA&ixlib=rb-4.1.0&q=85)',
          filter: showModal ? 'blur(8px) brightness(0.5)' : 'none'
        }}
        onClick={!showModal ? handleDoorClick : undefined}
      />
      
      {!showModal && (
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <div className="text-center text-white z-10">
            <h1 className="text-4xl font-bold mb-4 animate-pulse">GreenHouse Control</h1>
            <p className="text-lg opacity-75">Click the door to enter</p>
          </div>
        </div>
      )}

      {/* Modal */}
      {showModal && (
        <div className="fixed inset-0 flex items-center justify-center z-50">
          <Card 
            className={cn(
              "w-full max-w-md mx-4 bg-black/80 backdrop-blur-lg border-green-500/30 shadow-2xl transition-all duration-1000",
              loading && "animate-pulse scale-95 opacity-50"
            )}
          >
            <CardHeader className="space-y-1 text-center">
              <div className="mx-auto w-16 h-16 bg-green-600/20 rounded-full flex items-center justify-center mb-4 border-2 border-green-500/50">
                <Lock className="h-8 w-8 text-green-400" />
              </div>
              <CardTitle className="text-2xl text-white">Access Control</CardTitle>
              <CardDescription className="text-green-400">
                Enter credentials to unlock the greenhouse
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="email" className="text-green-400">Email</Label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-3 h-4 w-4 text-green-500" />
                    <Input
                      id="email"
                      type="email"
                      placeholder="admin@greenhouse.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="pl-10 bg-black/50 border-green-500/50 text-white placeholder-green-300/50 focus:border-green-400"
                      required
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="password" className="text-green-400">Password</Label>
                  <div className="relative">
                    <Lock className="absolute left-3 top-3 h-4 w-4 text-green-500" />
                    <Input
                      id="password"
                      type="password"
                      placeholder="password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      className="pl-10 bg-black/50 border-green-500/50 text-white placeholder-green-300/50 focus:border-green-400"
                      required
                    />
                  </div>
                </div>
                
                {error && (
                  <Alert variant="destructive" className="bg-red-900/20 border-red-500/50">
                    <AlertDescription className="text-red-400">{error}</AlertDescription>
                  </Alert>
                )}

                <Button 
                  type="submit" 
                  className="w-full bg-green-600 hover:bg-green-700 text-white font-semibold py-3 transition-all duration-300 hover:shadow-lg hover:shadow-green-500/25"
                  disabled={loading}
                >
                  {loading ? 'Unlocking...' : 'Enter Greenhouse'}
                </Button>
              </form>
              
              <div className="mt-4 text-center text-sm text-green-500/75">
                Demo access: admin@greenhouse.com / password
              </div>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  );
};

export default AnimatedLogin;