import { useEffect, useState } from 'react';
import LoadingSpinner from '../components/LoadingSpinner';
import {
  deleteCmsAdminInquiry,
  listCmsAdminInquiries,
  updateCmsAdminInquiry,
  type CmsAdminInquiry,
} from '../services/cmsAdminService';

export default function SiteCmsInquiries() {
  const [inquiries, setInquiries] = useState<CmsAdminInquiry[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const reload = () => {
    setLoading(true);
    listCmsAdminInquiries()
      .then(setInquiries)
      .catch(() => setError('Could not load inquiries.'))
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    reload();
  }, []);

  const markRead = async (inquiry: CmsAdminInquiry) => {
    try {
      await updateCmsAdminInquiry(inquiry.id, { is_read: true });
      reload();
    } catch {
      setError('Could not update inquiry.');
    }
  };

  const handleDelete = async (id: number) => {
    if (!window.confirm('Delete this inquiry?')) return;
    try {
      await deleteCmsAdminInquiry(id);
      reload();
    } catch {
      setError('Could not delete inquiry.');
    }
  };

  if (loading) return <LoadingSpinner label="Loading inquiries…" />;

  return (
    <div className="space-y-4">
      {error && <p className="rounded-lg bg-red-50 px-4 py-3 text-sm text-red-700">{error}</p>}
      <div className="rounded-xl border border-gray-200 bg-white shadow-sm">
        <div className="overflow-x-auto">
          <table className="min-w-full text-sm">
            <thead className="bg-gray-50 text-left text-gray-500">
              <tr>
                <th className="px-4 py-3 font-medium">From</th>
                <th className="px-4 py-3 font-medium">Company</th>
                <th className="px-4 py-3 font-medium">Message</th>
                <th className="px-4 py-3 font-medium">Status</th>
                <th className="px-4 py-3 font-medium" />
              </tr>
            </thead>
            <tbody>
              {inquiries.map((inquiry) => (
                <tr key={inquiry.id} className="border-t border-gray-100 align-top">
                  <td className="px-4 py-3">
                    <div className="font-medium text-navy-900">{inquiry.name}</div>
                    <div className="text-xs text-gray-500">{inquiry.email}</div>
                    <div className="text-xs text-gray-400">{new Date(inquiry.created_at).toLocaleString()}</div>
                  </td>
                  <td className="px-4 py-3">
                    <div>{inquiry.company || '—'}</div>
                    <div className="text-xs text-gray-500">{inquiry.role}</div>
                  </td>
                  <td className="px-4 py-3 max-w-md whitespace-pre-wrap text-gray-700">{inquiry.message}</td>
                  <td className="px-4 py-3">
                    <span className={`rounded-full px-2 py-0.5 text-xs ${inquiry.is_read ? 'bg-gray-100 text-gray-600' : 'bg-amber-100 text-amber-700'}`}>
                      {inquiry.is_read ? 'Read' : 'Unread'}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-right space-x-3">
                    {!inquiry.is_read && (
                      <button type="button" onClick={() => markRead(inquiry)} className="font-medium text-navy-900 hover:text-gold">
                        Mark read
                      </button>
                    )}
                    <button type="button" onClick={() => handleDelete(inquiry.id)} className="text-red-600 hover:text-red-800">
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
