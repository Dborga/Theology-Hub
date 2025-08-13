import { useAuth } from '@/contexts/AuthContext';
import { useLocation } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { supabase } from '@/integrations/supabase/client';

export const AuthDebug = () => {
  const { user, session, loading } = useAuth();
  const location = useLocation();
  const [realtimeSession, setRealtimeSession] = useState<any>(null);

  useEffect(() => {
    const checkSession = async () => {
      const { data: { session } } = await supabase.auth.getSession();
      setRealtimeSession(session);
    };
    checkSession();
  }, [location.pathname]);

  if (process.env.NODE_ENV !== 'development') {
    return null;
  }

  return (
    <div className="fixed bottom-4 right-4 bg-black/90 text-white p-3 rounded text-xs font-mono z-50 max-w-xs">
      <div className="font-bold mb-1">Auth Debug</div>
      <div>Path: {location.pathname}</div>
      <div>Auth Loading: {loading ? 'true' : 'false'}</div>
      <div>Context User: {user ? user.email : 'null'}</div>
      <div>Context Session: {session ? 'exists' : 'null'}</div>
      <div>Real Session: {realtimeSession ? 'exists' : 'null'}</div>
      <div>User ID: {user ? user.id : 'null'}</div>
      <div>Session expires: {session?.expires_at ? new Date(session.expires_at * 1000).toLocaleTimeString() : 'N/A'}</div>
      <div>Access Token: {session?.access_token ? 'exists' : 'null'}</div>
    </div>
  );
};
