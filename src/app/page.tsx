import { createClient } from '@/utils/supabase/server';

export default async function Home() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  
  let isConnected = false;
  let errorMsg = '';

  if (url && anonKey) {
    const supabase = await createClient();
    const { error } = await supabase.from('test_connection').select('*').limit(1);
    
    // 42P01 is the Postgres error code for "table does not exist"
isConnected = Boolean(error?.code === '42P01' || error?.code === 'PGRST205' || error?.message?.includes('does not exist') || error?.message?.includes('schema cache'));  } else {
    errorMsg = 'Missing environment variables';
  }

  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-24 bg-gray-50">
      <h1 className="text-4xl font-bold mb-6 text-gray-900">PhilFIDA Procurement</h1>
      
      <div className="bg-white p-8 rounded-lg shadow-md w-full max-w-md space-y-4">
        <div className="flex justify-between items-center">
          <span className="font-medium text-gray-700">Supabase URL:</span>
          <span className={url ? 'text-green-600' : 'text-red-600'}>
            {url ? '✅ Loaded' : '❌ Missing'}
          </span>
        </div>
        
        <div className="flex justify-between items-center">
          <span className="font-medium text-gray-700">Anon Key:</span>
          <span className={anonKey ? 'text-green-600' : 'text-red-600'}>
            {anonKey ? '✅ Loaded' : '❌ Missing'}
          </span>
        </div>
        
        <div className="flex justify-between items-center border-t pt-4">
          <span className="font-bold text-gray-900">Connection Test:</span>
          <span className={isConnected ? 'text-green-600 font-bold' : 'text-red-600 font-bold'}>
            {isConnected ? '✅ Connected' : `❌ ${errorMsg}`}
          </span>
        </div>
      </div>
      
      <p className="mt-8 text-sm text-gray-500">Phase 2: Connect & Deploy</p>
    </main>
  );
}