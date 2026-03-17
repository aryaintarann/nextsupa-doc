'use client';

import { useState } from 'react';
import { addChangelog } from '@/app/actions/changelog';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';

export default function AdminChangelogPage() {
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState<{ type: 'error' | 'success', text: string } | null>(null);

  async function handleSubmit(formData: FormData) {
    setLoading(true);
    setMessage(null);
    const result = await addChangelog(formData);
    
    if (result?.error) {
      setMessage({ type: 'error', text: result.error.message });
    } else {
      setMessage({ type: 'success', text: 'Changelog published successfully!' });
      // Optionally reset the form here
    }
    setLoading(false);
  }

  return (
    <div className="container max-w-2xl mx-auto py-12 px-4">
      <h1 className="text-3xl font-bold mb-8">Add New Changelog</h1>
      
      {message && (
        <div className={`p-4 rounded-md mb-6 ${message.type === 'error' ? 'bg-destructive/10 text-destructive' : 'bg-green-100 text-green-800'}`}>
          {message.text}
        </div>
      )}

      <form action={handleSubmit} className="space-y-6">
        <div className="space-y-2">
          <label htmlFor="title" className="text-sm font-medium">Title</label>
          <Input id="title" name="title" required placeholder="e.g. Added Supabase Middleware" />
        </div>
        
        <div className="space-y-2">
          <label htmlFor="version" className="text-sm font-medium">Version</label>
          <Input id="version" name="version" required placeholder="e.g. v1.2.0" />
        </div>
        
        <div className="space-y-2">
          <label htmlFor="content" className="text-sm font-medium">Markdown Content</label>
          <Textarea 
            id="content" 
            name="content" 
            required 
            placeholder="Describe the changes..." 
            className="min-h-[200px] font-mono"
          />
        </div>

        <Button type="submit" disabled={loading} className="w-full">
          {loading ? 'Publishing...' : 'Publish Changelog'}
        </Button>
      </form>
    </div>
  );
}
